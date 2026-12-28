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
	<Card sx={{ marginBottom: 2 }}>
		<CardContent>
			<Typography gutterBottom variant="h5" component="div">
				{transaction.ts_date.toDateString()}
			</Typography>
			<Typography variant="body2" sx={{ color: "text.secondary" }}>
				{transaction.ts_amount.toFixed()}
				{transaction.ts_from_acc.ac_id.toFixed()}
				{transaction.ts_to_acc.ac_id.toFixed()}
			</Typography>
		</CardContent>
		<CardActions>
			<Button size="small" onClick={() => onSeeMore(transaction)}>
				See More
			</Button>
		</CardActions>
	</Card>
);

export default TransactionCard;
