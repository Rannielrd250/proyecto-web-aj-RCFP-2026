from flask import Flask, jsonify
from flask_cors import CORS
from database import get_connection 

app = Flask(__name__)
CORS(app)

#get_connection()
#app.registar_blueprint(categoria_db)

print("Conexion Exitosa a db")

@app.route("/verusuario", methods=["GET"])
def usuario():
    return jsonify({"nombre": "Ranniel Fernandez"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)
