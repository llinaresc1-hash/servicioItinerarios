from flask import Flask, jsonify
from flask_cors import CORS
from flasgger import Swagger
import requests

app = Flask(__name__)

CORS(app)

Swagger(app)

API_URL = "https://airportgap.com/api/airports"

@app.route('/airport/<id>', methods=['GET'])
def get_airport(id):

    """
    Consultar aeropuerto por ID
    ---
    parameters:
      - name: id
        in: path
        type: string
        required: true

    responses:
      200:
        description: Información aeropuerto
    """

    response = requests.get(
        f"{API_URL}/{id}"
    )

    if response.status_code == 200:

        return jsonify(
            response.json()
        )

    return jsonify({
        "error":"Aeropuerto no encontrado"
    }), 404

if __name__ == '__main__':

    app.run(
        debug=True,
        port=5000
    )
