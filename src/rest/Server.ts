import express, { Application, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import * as http from "http";
import cors from "cors";
import session from "express-session";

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
		this.express.use(session());
	}

	private registerRoutes(): void {
		this.express.get("/echo/:msg", Server.echo);
		this.express.post("/register/:username/:password", Server.addNewAccount);
		this.express.put("/login/:username/:password", Server.authenticateUser);
		this.express.get("/accounts/:userid", Server.getAccounts);
		this.express.post("/accounts/:userid", Server.addNewAccount);
		this.express.get("/transactions/:accountid", Server.getTransactions);
		this.express.get("/transactions/:from/:to/:amount", Server.newTransaction);
	}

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
			const results = await this.facade.users.authenticateUser(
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

	// Register New User

	private static async addNewUser(req: Request, res: Response): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { username, password } = request;
			const results = await this.facade.users.registerUser(username, password);
			if (results) {
				res.status(StatusCodes.OK).json({ result: true });
			} else {
				res.status(StatusCodes.OK).json({ result: false });
			}
		} catch (error) {
			// send error codes
		}
	}

	// add new account to user

	private static async addNewAccount(
		req: Request,
		res: Response,
	): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { userid } = request;
			const result = await this.facade.accounts.registerAccount(userid);
			res.status(StatusCodes.OK).json({ result: result });
		} catch (error) {
			// send error codes
		}
	}

	// list accounts for user

	private static async getAccounts(req: Request, res: Response): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { userid } = request;
			const results = await this.facade.accounts.listUserAccounts(userid);
			res.status(StatusCodes.OK).json({ accounts: results });
		} catch (error) {
			// send error codes
		}
	}

	// list transaction history for account

	private static async getTransactions(
		req: Request,
		res: Response,
	): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { accountid } = request;
			const results =
				await this.facade.transactions.getTransactionsOnAccount(accountid);
			res.status(StatusCodes.OK).json({ transactions: results });
		} catch (error) {
			// send error codes
		}
	}

	// make new transaction on account

	private static async newTransaction(
		req: Request,
		res: Response,
	): Promise<void> {
		try {
			const request = req.body;
			this.validateQuery(request);
			const { from, to, amount } = request;
			const result = await this.facade.transactions.newTransaction(
				from,
				to,
				amount,
			);
			if (result) {
				res.status(StatusCodes.OK).json({ result: true });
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
