import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDatabase = async () => {
	try {
		await mongoose.connect(process.env.MONGO_URI, {
			useNewUrlParser: true,
			useUnifiedTopology: true,
		});
		// maybe add a debug message about this later
	} catch (error) {
		// maybe add a debug message about this later
		process.exit(1);
	}
};

export default connectDatabase;
