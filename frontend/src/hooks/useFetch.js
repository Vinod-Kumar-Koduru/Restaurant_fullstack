import { useEffect, useState } from "react";
import axios from "../api/axios";

const useFetch = (url) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;

        axios
            .get(url)
            .then((res) => mounted && setData(res.data))
            .catch((err) => mounted && setError(err.message))
            .finally(() => mounted && setLoading(false));

        return () => (mounted = false);
    }, [url]);

    return { data, loading, error };
};

export default useFetch;
