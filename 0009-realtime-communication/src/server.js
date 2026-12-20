import app from './app/app.js';
import {createServer} from 'http';
import initializeSockets from './sockets/socket.server.js';


const httpServer = createServer(app);
initializeSockets(httpServer);




httpServer.listen(3000, () => {
  console.log('Server is running on port 3000');
})
