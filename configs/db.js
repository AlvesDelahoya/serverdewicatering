import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // Event listeners untuk monitoring koneksi
        mongoose.connection.on('connected', () => 
            console.log("✅ Database Connected to MongoDB Atlas")
        );
        
        mongoose.connection.on('error', (err) => 
            console.error("❌ Database Connection Error:", err)
        );
        
        mongoose.connection.on('disconnected', () => 
            console.log("⚠️ Database Disconnected")
        );
        
        // Konfigurasi koneksi dengan options untuk MongoDB Atlas
        await mongoose.connect(`${process.env.MONGODB_URI}greencart`, {
            maxPoolSize: 10, // Maintain up to 10 socket connections
            serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
            socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
            bufferCommands: false // Disable mongoose buffering
        });
        
        console.log("🚀 MongoDB Atlas connection established successfully");
        
    } catch (error) {
        console.error("❌ Database Connection Failed:", error.message);
        process.exit(1); // Exit process if database connection fails
    }
}

export default connectDB;