export const create = (req, res) => {
        console.log("hello baby");
        console.log(req.body);
        console.log(req.files);

        res.status(200).json({
            message: "File successfully completed",
            data : req.body,
        })
}

