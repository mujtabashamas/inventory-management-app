import mongoose from 'mongoose';

const connection = {};

export async function connectDB() {
  // If already connected, return existing connection
  if (connection.isConnected) {
    return;
  }

  // If connecting, wait for it to complete
  if (connection.isConnecting) {
    await connection.isConnecting;
    return;
  }

  try {
    connection.isConnecting = new Promise(async (resolve, reject) => {
      try {
        const db = await mongoose.connect(process.env.MONGODB_URI, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });

        connection.isConnected = db.connections[0].readyState;
        console.log('MongoDB Connected Successfully');
        resolve();
      } catch (error) {
        console.error('MongoDB connection error:', error);
        reject(error);
      }
    });

    await connection.isConnecting;
  } catch (error) {
    console.error('Database connection failed:', error);
    throw new Error('Database connection failed');
  }
}
