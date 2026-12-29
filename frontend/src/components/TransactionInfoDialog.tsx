import * as React from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { TransactionInfoDialogProps } from "../constants/interfaces";

const TransactionInfoDialog: React.FC<TransactionInfoDialogProps> = ({
	transaction,
	openDialog,
	onClose,
}) => {
	return (
		<Dialog open={openDialog} onClose={onClose}>
			<DialogTitle>Transaction Details</DialogTitle>
			<DialogContent>
				<Typography variant="h6">
					{transaction.ts_date.toDateString()}
				</Typography>
				<Typography variant="body1">
					<strong>Amount:</strong> {transaction.ts_amount.toString()}
				</Typography>
				<Typography variant="body1">
					<strong>From:</strong> {transaction.ts_from_acc.ac_name}
				</Typography>
				<Typography variant="body1">
					<strong>To:</strong> {transaction.ts_to_acc.ac_name}
				</Typography>
			</DialogContent>
			<DialogActions>
				<Button onClick={() => onClose(transaction)} color="primary">
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default TransactionInfoDialog;
