import dns from "node:dns/promises";

try {
    const respuesta = await dns.resolveSrv(
        "_mongodb._tcp.proyecto-clase.chlq0r4.mongodb.net"
    );

    console.log("Respuesta:", respuesta);
} catch (error) {
    console.log("Error completo:");
    console.log(error);
}