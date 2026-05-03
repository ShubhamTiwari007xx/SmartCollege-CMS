import prisma from "../config/db.js";

export async function createCourse (req, res) {
    const {title,code} = req.body;

    try{
    const Course = await prisma.course.create({
        data: {
            title: title,
            code: code,
            creatorId: req.user.id
        }
    });
    res.status(201).json({ message: "Course created successfully", Course })
}
    catch (err) {
    // This will print the full error (including the Prisma error code) to your terminal
    console.error("PRISMA ERROR:", err); 
    
    res.status(500).json({ 
        message: "Error fetching courses", 
        error: err.message, // This will show the error text in DevTools
        stack: err.stack    // This will show exactly where it failed
    });
}
}
export async function getCourses (req, res) { 
    try {
        const courses = await prisma.course.findMany(
            {
                where: {
                    creatorId: req.user.id
                },
                orderBy: {
                    id: 'desc',
                },
            });
        res.status(200).json(courses);  
    } catch (error) {
        res.status(500).json({ message: "Error fetching courses", error });
    }
}


export async function updateCourse(req, res) {
    const { id, code } = req.body;
    try {
        const updatedCourse = await prisma.course.update({
            where: {
                id: (id)
            },
            data: {
                code: code
            }
        });
        res.status(200).json({ message: "Course updated successfully", updatedCourse });
    } catch (error) {
        res.status(500).json({ message: "Error updating course", error });
    }
}


export async function deleteCourse (req, res){
    const {id} = req.body;
    try {
        const deletedCourse = await prisma.course.delete({
            where: {
                id: id
            }
        });
        res.status(200).json({ message: "Course deleted successfully", deletedCourse });
    } catch (error) {
        res.status(500).json({ message: "Error deleting course", error });
    }
}
