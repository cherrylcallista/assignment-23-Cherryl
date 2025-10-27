import { StudentTypes } from "@/utils/Types";
import StudentDisplay from "./StudentDisplay";
import { getStudent } from "@/utils/functions";

type PageType = {
  params: Promise<{
    id: string; 
  }>;
};

async function page({ params }: PageType) {
    const { id } = await params;
    
    const student: StudentTypes = await getStudent(id.toString())

    return (
        <StudentDisplay { ...student } />
    );
};

export default page;