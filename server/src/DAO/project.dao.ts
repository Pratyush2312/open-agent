import { ChatModel } from "../models/chat.model.js";
import { ProjectModel } from "../models/project.model.js";

export class ProjectDAO {

    /**
     * Creates a new project
     */
    async createProject(title: string, instructions: string, userId: string) {
        return ProjectModel.create({ title, instructions, userId });
    }

    /**
     * Lists projects of an user
     */
    async listProjectsByUser(userId: string) {
        return ProjectModel.find({ userId });
    }

    /**
     * Renames a project of a particular user
     */
    async renameProject(projectId: string, userId: string, title: string) {
        return ProjectModel.findOneAndUpdate(
            { _id: projectId, userId },
            { $set: { title } },
            { new: true, runValidators: true }
        ).exec();
    }

    /**
     * Updates project instructions
     */
    async updateProjectInstructions(projectId: string, instructions: string, userId: string) {
        return ProjectModel.findOneAndUpdate(
            { _id: projectId, userId },
            { $set: { instructions } },
            { new: true, runValidators: true }).exec();
    }

    /**
     * Retrieves a project by id
     */

    async findProjectById(projectId: string, userId: string) {
        return ProjectModel.findOne({ _id: projectId, userId }).exec();
    }

    /**
     * Deletes a project
     */
    /**
 * Deletes a project and unassigns all conversations belonging to it.
 */
    async deleteProject(projectId: string, userId: string) {
        const deletedProject = await ProjectModel.findOneAndDelete({
            _id: projectId,
            userId,
        }).exec();

        if (!deletedProject) return null;

        await ChatModel.updateMany(
            { projectId: deletedProject._id, userId },
            { $set: { projectId: null } }
        ).exec();

        return deletedProject;
    }
}

export const projectDAO = new ProjectDAO();