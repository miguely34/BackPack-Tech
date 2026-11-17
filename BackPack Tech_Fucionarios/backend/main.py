
import os
import psycopg2
from dotenv import load_dotenv

# Carrega as configurações do arquivo .env
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, ".env"))

DATABASE_URL = os.getenv("DATABASE_URL")


def testar_conexao():
    if not DATABASE_URL:
        print("ERRO: DATABASE_URL não encontrada no arquivo .env")
        return

    conexao = None
    cursor = None

    try:
        print("Conectando ao Supabase...")

        conexao = psycopg2.connect(
            DATABASE_URL,
            connect_timeout=10
        )

        cursor = conexao.cursor()

        print("Conexão realizada com sucesso!")

        # Consulta de teste: busca os primeiros produtos
        cursor.execute("""
            SELECT id_produto, nome, preco
            FROM produto
            ORDER BY id_produto
            LIMIT 5;
        """)

        produtos = cursor.fetchall()

        print("\n--- PRODUTOS CADASTRADOS ---")

        if produtos:
            for produto in produtos:
                print(
                    f"ID: {produto[0]} | "
                    f"Nome: {produto[1]} | "
                    f"Preço: R$ {produto[2]}"
                )
        else:
            print("Nenhum produto encontrado.")

    except psycopg2.OperationalError as erro:
        print("\nERRO DE CONEXÃO COM O SUPABASE:")
        print(erro)

    except psycopg2.Error as erro:
        print("\nERRO NA CONSULTA AO BANCO:")
        print(erro)

    except Exception as erro:
        print("\nERRO INESPERADO:")
        print(erro)

    finally:
        if cursor:
            cursor.close()

        if conexao:
            conexao.close()
            print("\nConexão encerrada.")


if __name__ == "__main__":
    testar_conexao()
