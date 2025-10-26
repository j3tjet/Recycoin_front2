Instalación de Celestia Node

Ejecuta el script oficial para instalar la versión v0.21.9-mammoth-v0.0.17:

bash -c "$(curl -sL https://docs.celestia.org/celestia-node.sh)" -- -v v0.21.9-mammoth-v0.0.17


Esto descargará e instalará el binario celestia.

🗄️ Inicializar el nodo (crear base de datos)

Antes de arrancar el nodo, debes inicializar la base de datos local:

celestia light init --p2p.network mammoth


Esto creará los directorios de configuración y almacenamiento en:

~/.celestia-light-mammoth

▶️ Iniciar el nodo Light

Ejecuta el nodo conectándolo al core endpoint global:

celestia light start \
  --p2p.network mammoth \
  --core.ip global.grpc.mamochain.com \
  --core.port 9090 \
  --rpc.skip-auth

✅ Verificar que funciona

En otra terminal, prueba que el nodo responde:

curl http://localhost:26658/status


Si todo está bien, verás información del nodo sincronizado en la red Mammoth.

# segundo repositorio :
(https://github.com/j3tjet/Recycoin_front2)
# contrato de token:
https://sepolia.etherscan.io/address/0x42047a5ba9646edd4195bc3fd22aeba0d039be4d

https://github.com/j3tjet/Recycoin_contrato

# Instalar dependencias del proyecto en ambos repositorios
npm i# front2basura
