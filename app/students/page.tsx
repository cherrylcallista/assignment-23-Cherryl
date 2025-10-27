import { getAllStudent } from '@/utils/functions';
import StudentTable from './StudentTable';

async function page () {
    const students = await getAllStudent();

    return (
        <StudentTable students={students} />
    );
};

export default page;