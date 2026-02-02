type StudentProps = {
    id: number;
    name: string;
    course: string;
};

function Student({ id, name, course }: StudentProps) {
    return <p>{id} - {name} - {course}</p>;
}
export default Student;