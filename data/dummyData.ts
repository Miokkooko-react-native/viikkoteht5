import { RowData } from "../types/RowData";


const dummyData: RowData[] = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    title: `Task ${i + 1}`,
    done: false
}));
export default dummyData;
