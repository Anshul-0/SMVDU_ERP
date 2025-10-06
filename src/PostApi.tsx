import axios  from "axios";

export const api = axios.create({
    baseURL:"http://localhost:5000"
});

//get method

export const getPost = () =>{
    return api.get("/posts")
};

//delete method

export const deletePost = () => {
    return api.delete("/posts");
};

//post method

export const postData = () => {
    return api.post("/posts");
};

//Put method
export const updateData = () => {
    return api.put("/posts");
};