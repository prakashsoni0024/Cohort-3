import postModel from "../models/post.model.js";
import { uploadImage } from "../services/storage.service.js";

export const createPost = async (req, res) => {

    const { caption } = req.body;
    const file = req.file;
 
    if( !caption || !file) {
        return res.status(400).json({ message: "Caption and image are required" });
    }

    const imageUrl = await uploadImage(file.buffer, file.originalname);
    console.log(imageUrl);

    const newPost = new postModel({
        caption,
        image: imageUrl.url
    });

    await newPost.save();




    res.status(200).json({ message: "Post created successfully" });
};

export const getAllPosts = async (req, res) => {

    const posts = await postModel.find();
    res.status(200).json({
        success: true,
        message: "Posts fetched successfully",
        posts
    });
}