import * as React from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Card from "@mui/material/Card";
import { LoginCardProps } from "../constants/interfaces";
import Input from "@mui/material/Input";

const LoginCard: React.FC<LoginCardProps> = ({ onLogin, onRegister }) => {
	return (
		<Card style={{ textAlign: "center" }}>
			<CardHeader title="Login" />
			<CardContent className="justify-center">
				<Typography variant="body1">
					<strong>Username:</strong> <Input></Input>
				</Typography>
				<Typography variant="body1">
					<strong>Password:</strong> <Input type="password"></Input>
				</Typography>
			</CardContent>
			<CardActions className="justify-center">
				<Button onClick={() => onLogin()} color="primary">
					Login
				</Button>
				<Button onClick={() => onRegister()} color="secondary">
					Register
				</Button>
			</CardActions>
		</Card>
	);
};

export default LoginCard;
