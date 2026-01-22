import React, { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import {Navigate} from 'react-router-dom';

const modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [{ list: "ordered" }],
      ["link", "image"],
      ["clean"],
    ],
  };
const formats = [
    "header",
    "bold", "italic", "underline", "strike", "blockquote",
    "list",
    "link", "image"
  ];


const CreatePost = () => {
    const [title,setTitle]=useState('');
    const [summary,setSummary]=useState('');
    const [content,setContent]=useState('');
    const[files,setFiles]=useState('');
    const[redirect,setRedirect]=useState(false);

   async function handleNewPost(e){
        const data=new FormData();
        data.set('title',title);
        data.set("summary",summary);
        data.set("content",content);
        data.set("file",files[0]); 
      
        e.preventDefault();
        const res=await fetch("http://localhost:8000/post",{
            method:"POST",
            body: data,
            credentials:'include',
        });
        
        if(res.ok)
        {
          setRedirect(true);
        }
    }

    if(redirect)
    {
      return <Navigate to={'/'} />
    }

  return (
    <form onSubmit={handleNewPost}>
        <input type='text' placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)}/>
        <input type='summary'placeholder='Summary' value={summary} onChange={e=>setSummary(e.target.value)}/>
        <input type='file'  onChange={e=>setFiles(e.target.files)}/>
        <ReactQuill value={content} onChange={newValue=>setContent(newValue)} modules={modules} formats={formats} />
        <button style={{marginTop:'10px'}}>Create Post </button>
    </form>
  )
}

export default CreatePost
