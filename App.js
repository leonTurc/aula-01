import { StyleSheet, Text, View } from "react-native";

export default function App() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Titulo 1</Text>
			<Text style={styles.txt}>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum erat
				purus, posuere vitae erat a, euismod sodales felis. Etiam ultricies
				sapien vitae nisl cursus efficitur. Duis ut fringilla est. Nulla
				eleifend risus eu velit pulvinar, sed hendrerit quam luctus. Aenean nec
				turpis id felis laoreet iaculis. Suspendisse mi libero, rutrum sed
			</Text>
			<Text style={styles.title}>Titulo 2</Text>
			<Text style={styles.txt}>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum erat
				purus, posuere vitae erat a, euismod sodales felis. Etiam ultricies
				sapien vitae nisl cursus efficitur. Duis ut fringilla est. Nulla
				eleifend risus eu velit pulvinar, sed hendrerit quam luctus. Aenean nec
				turpis id felis laoreet iaculis. Suspendisse mi libero, rutrum sed
			</Text>
			<Text style={styles.title}>Titulo 3</Text>
			<Text style={styles.txt}>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum erat
				purus, posuere vitae erat a, euismod sodales felis. Etiam ultricies
				sapien vitae nisl cursus efficitur. Duis ut fringilla est. Nulla
				eleifend risus eu velit pulvinar, sed hendrerit quam luctus. Aenean nec
				turpis id felis laoreet iaculis. Suspendisse mi libero, rutrum sed
			</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	title: {
		fontSize: 25,
		color: "red",
	},
});
