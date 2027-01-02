import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { TransactionCardProps } from "../constants/interfaces";

const TransactionCard: React.FC<TransactionCardProps> = ({
	transaction,
	onSeeMore,
}) => (
	<Card>
		<CardContent>
			<Typography variant="h5">{transaction.date.toDateString()}</Typography>
			<Typography variant="body2" sx={{ color: "text.secondary" }}>
				{transaction.amount.toFixed()}
				{transaction.from.toFixed()}
				{transaction.to.toFixed()}
			</Typography>
		</CardContent>
		<CardActions>
			<Button onClick={() => onSeeMore(transaction)}>See More</Button>
		</CardActions>
	</Card>
);

export default TransactionCard;
