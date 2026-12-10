
export const fetchTasks = async () => {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=10"
        );

        // Check API response
        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        // Convert JSON response into JavaScript data
        const data = await response.json();

        return data;

    } catch (error) {

        console.error("API Error:", error.message);

        throw error;
    }
};
