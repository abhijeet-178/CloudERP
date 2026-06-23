import { Server }
from "socket.io";

let io: Server;

export const initSocket =
(server: any) => {

  io = new Server(server, {

    cors: {

      origin: "*",

      methods: [
        "GET",
        "POST",
      ],
    },
  });

  ////////////////////////////////////////////////////
  // CONNECTION
  ////////////////////////////////////////////////////

  io.on(
    "connection",

    (socket) => {

      console.log(

        "Socket connected:",

        socket.id
      );

      //////////////////////////////////////////////////
      // JOIN TENANT ROOM
      //////////////////////////////////////////////////

      socket.on(

        "joinTenant",

        (tenantId) => {

          socket.join(
            tenantId
          );

          console.log(

            `Joined tenant room: ${tenantId}`
          );
        }
      );

      //////////////////////////////////////////////////
      // DISCONNECT
      //////////////////////////////////////////////////

      socket.on(
        "disconnect",

        () => {

          console.log(

            "Socket disconnected:",

            socket.id
          );
        }
      );
    }
  );

  return io;
};

////////////////////////////////////////////////////
// GET IO
////////////////////////////////////////////////////

export const getIO =
() => {

  if (!io) {

    throw new Error(
      "Socket not initialized"
    );
  }

  return io;
};