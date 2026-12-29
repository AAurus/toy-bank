import * as React from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { NewTransactionDialogProps } from "../constants/interfaces";
import Input from "@mui/material/Input";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const NewTransactionDialog: React.FC<NewTransactionDialogProps> = ({
	openDialog,
	onClose,
	onSubmit,
}) => {
	return (
		<Dialog open={openDialog} onClose={onClose}>
			<DialogTitle>New Transaction</DialogTitle>
			<DialogContent>
				<Typography variant="h6">{/* date here */}</Typography>
				<Typography variant="body1">
					<strong>Amount:</strong> <Input></Input>
				</Typography>
				<Typography variant="body1">
					<strong>From:</strong>
					<Select>
						<MenuItem></MenuItem>
					</Select>
				</Typography>
				<Typography variant="body1">
					<strong>To:</strong>
					<Select>
						<MenuItem></MenuItem>
					</Select>
				</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={() => onSubmit()} color="primary">
					Submit
				</Button>
				<Button onClick={() => onClose()} color="secondary">
					Close and Return
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default NewTransactionDialog;
