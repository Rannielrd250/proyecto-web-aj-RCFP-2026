import os 
class config:
    SERVER = os.getenv("DB_SERVER", "localhost\\SQLEXPRESS")
    DATABASE = os.getenv("DB_DATABASE", "PizzeriaDB")
    DRIVER = os.getenv("DB_DRIVER", "ODBC Driver 18 for SQL Server")

    SQLSERVER_CONNECTION_STRING = (
        f"DRIVER={{{DRIVER}}};"
        f"SERVER={SERVER};"
        f"DATABASE={DATABASE};"
        f"Truested_Connection=yes;"
        f"TruestServerCertificate=yes;"
    )