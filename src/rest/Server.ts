import express, { Application, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import * as http from "http";

export default class Server {
	private readonly port: number;
	private express: Application;
	private server: http.Server | undefined;
	private static facade: undefined; // make a facade for control

	constructor(port: number) {
		this.port = port;
		this.express = express();
	}
}
