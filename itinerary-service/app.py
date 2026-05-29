from flask import Flask, request, jsonify
from flask_cors import CORS
from flasgger import Swagger
import pymysql

app = Flask(__name__)

CORS(app)

Swagger(app)

conexion = pymysql.connect(
    host='localhost',
    user='admin',
    password='123456',
    database='itinerarios'
)

@app.route('/itinerarios', methods=['GET'])
def listar():

    """
    Listar itinerarios
    ---
    responses:
      200:
        description: Lista de itinerarios
    """

    cursor = conexion.cursor()

    cursor.execute(
        "SELECT * FROM itinerario"
    )

    datos = cursor.fetchall()

    resultado = []

    for fila in datos:

        resultado.append({

            "id": fila[0],
            "origen": fila[1],
            "destino": fila[2],
            "fecha": str(fila[3])
        })

    return jsonify(resultado)

@app.route('/itinerarios', methods=['POST'])
def crear():

    """
    Crear itinerario
    ---
    parameters:
      - name: body
        in: body
        required: true

    responses:
      200:
        description: Itinerario creado
    """

    data = request.json

    cursor = conexion.cursor()

    sql = '''
    INSERT INTO itinerario(
        origen,
        destino,
        fecha
    )
    VALUES(%s,%s,%s)
    '''

    cursor.execute(
        sql,
        (
            data['origen'],
            data['destino'],
            data['fecha']
        )
    )

    conexion.commit()

    return jsonify({
        "mensaje":"Itinerario creado"
    })

@app.route('/itinerarios/<id>', methods=['DELETE'])
def eliminar(id):

    """
    Eliminar itinerario
    ---
    parameters:
      - name: id
        in: path
        type: integer
        required: true

    responses:
      200:
        description: Itinerario eliminado
    """

    cursor = conexion.cursor()

    cursor.execute(
        "DELETE FROM itinerario WHERE id=%s",
        (id,)
    )

    conexion.commit()

    return jsonify({
        "mensaje":"Itinerario eliminado"
    })

if __name__ == '__main__':

    app.run(
        debug=True,
        port=5001
    )
