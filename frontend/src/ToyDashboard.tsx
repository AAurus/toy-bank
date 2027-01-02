import * as React from "react";
import TransactionInfoDialog from "./components/TransactionInfoDialog";
import NewTransactionDialog from "./components/NewTransactionDialog";
import { Transaction } from "./constants/interfaces";
import LoginCard from "./components/LoginCard";
import TransactionCard from "./components/TransactionCard";

const ToyDashboard = () => {
	const handleSubmitNewTransaction = async () => {};
	const handleCloseDialog = async () => {
		setOpenDialog(false);
		setInfoTrans(null);
	};
	const handleTransactionSeeMore = (transaction: Transaction) => {
		setInfoTrans(transaction);
		setOpenDialog(true);
	};

	const handleLogin = (username: string, password: string) => {};

	const [infoTrans, setInfoTrans] = React.useState<Transaction | null>(null);
	const [errorToastOpen, setErrorToastOpen] = React.useState(false);
	const [openDialog, setOpenDialog] = React.useState(false); // For room info dialog visibility

	return (
		<div className="bg-gray-500 min-h-screen text-black flex flex-col">
			{/* HEADER */}
			<header className="font-semibold text-4xl py-4 pl-4 text-gray-50">
				TOY BANK
			</header>

			{/* BODY */}
			<div className="flex-1 flex flex-row">
				{/* LEFT COLUMN */}
				<div className="w-1/5 p-4 bg-gray-50"></div>

				{/* internal content */}
				<div className="w-3/5 bg-yellow-100">
					<TransactionCard
						transaction={{ date: new Date(), from: 1, to: 0, amount: 10 }}
						onSeeMore={handleTransactionSeeMore}
					/>
					{/* <LoginCard onLogin={() => {}} onRegister={() => {}}></LoginCard> */}
				</div>

				{/* RIGHT COLUMN */}
				<div className="w-1/5 p-4 bg-gray-50"></div>
			</div>

			{/* FOOTER GUTTERSPACE */}
			<footer className="py-4"></footer>

			{/* Dialog for See More */}
			{infoTrans && (
				<TransactionInfoDialog
					transaction={infoTrans}
					openDialog={openDialog}
					onClose={handleCloseDialog}
				/>
			)}

			{/* Error toaster component */}
			{/* <Snackbar
				open={errorToastOpen}
				autoHideDuration={3000}
				onClose={handleCloseToast}
			>
				<Alert
					onClose={handleCloseToast}
					severity="error"
					sx={{ width: "100%" }}
				>
					You can only select 5 rooms max.
				</Alert>
			</Snackbar> */}

			{/* Dashboard Popup */}
			{/* <RoomsDashboard
				rooms={selectedRooms}
				openDialog={openDashboard}
				onCloseDialog={handleCloseDashboard}
			/> */}
		</div>
	);
};

export default ToyDashboard;
