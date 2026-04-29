declare namespace Blog {
	interface FormTheProps {
		hienThiModal: boolean;
		dongModal: () => void;
		theSua: The | null;
		onFinish: (values: any) => void;
	}
}
