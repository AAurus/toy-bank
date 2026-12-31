import express, { Application, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import * as http from "http";
import cors from "cors";

import BankFacade from "../controller/BankFacade";

export default class Server {
	private readonly port: number;
	private express: Application;
	private server: http.Server | undefined;
	private static facade: BankFacade; // make a facade for control

	constructor(port: number) {
		this.port = port;
		this.express = express();

		Server.facade = new BankFacade();
	}

	private registerMiddleware(): void {
		this.express.use(express.json());
		this.express.use(express.raw({ type: "application/*", limit: "10mb" }));
		this.express.use(cors());
	}

	private registerRoutes(): void {}

	// Echo

	private static echo(req: Request, res: Response): void {
		try {
			const response = Server.performEcho(req.params.msg);
			res.status(StatusCodes.OK).json({ result: response });
		} catch (err) {
			res.status(StatusCodes.BAD_REQUEST).json({ error: err });
		}
	}

	private static performEcho(msg: string): string {
		if (typeof msg !== "undefined" && msg !== null) {
			return `${msg}`;
		} else {
			return "Message not provided";
		}
	}

	// Authenticate User

	private static async authenticateUser(
		req: Request,
		res: Response,
	): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { username, password } = request;
			const results = await this.facade.userController.authenticateUser(
				username,
				password,
			);
			if (results) {
				res.status(StatusCodes.OK).json({ result: true });
			} else {
				res.status(StatusCodes.OK).json({ result: false });
			}
		} catch (error) {
			// send error codes
		}
	}

	private static async addNewUser(req: Request, res: Response): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { username, password } = request;
			const results = await this.facade.userController.registerUser(
				username,
				password,
			);
			if (results) {
				res.status(StatusCodes.OK).json({ result: true });
			} else {
				res.status(StatusCodes.OK).json({ result: false });
			}
		} catch (error) {
			// send error codes
		}
	}

	private static validateQuery(request: unknown) {
		if (
			typeof request !== "object" ||
			request === null ||
			request === undefined
		) {
			throw new Error("Invalid Request: body is not valid JSON");
		}
	}
}
