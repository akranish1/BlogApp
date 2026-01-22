import React, { useEffect, useState } from 'react'
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import {Navigate, useParams} from 'react-router-dom';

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



const EditPost = () => {
        const{id}=useParams();
        const [title,setTitle]=useState('');
        const [summary,setSummary]=useState('');
        const [content,setContent]=useState('');
        const[files,setFiles]=useState('');
        const[redirect,setRedirect]=useState(false);

        useEffect(() => {
  let ignore = false;

  const fetchPost = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:8000"}/post/${id}`, {
        cache: "no-store", // Always get fresh data
      });

      if (!res.ok) throw new Error("Failed to fetch post");

      const postInfo = await res.json();
      if (ignore) return;

      setTitle(postInfo.title || "");
      setSummary(postInfo.summary || "");
      setContent(postInfo.content || "");

    } catch (err) {
      console.error("Error fetching post:", err.message);
    }
  };

  fetchPost();

  // Cleanup function to cancel state updates if component unmounts
  return () => { ignore = true; };
}, [id]);

        async function updatePost(e){
            e.preventDefault();
            const data=new FormData();
                data.set('title',title);
                data.set("summary",summary);
                data.set("content",content);
                data.set("id",id);
                if(files?.[0]){
                    data.set("file",files?.[0]);
                }
                 
            const res=await fetch('http://localhost:8000/post',{
                method:'PUT',
                body:data,
                credentials:'include',
            })
            if(res.ok){
                setRedirect(true)
            }
            
        }

        
            if(redirect)
            {
              return <Navigate to={'/post/'+id} />
            }
  return (
    <form onSubmit={updatePost}>
            <input type='text' placeholder='Title' value={title} onChange={e=>setTitle(e.target.value)}/>
            <input type='summary'placeholder='Summary' value={summary} onChange={e=>setSummary(e.target.value)}/>
            <input type='file'  onChange={e=>setFiles(e.target.files)}/>
            <ReactQuill value={content} onChange={newValue=>setContent(newValue)} modules={modules} formats={formats} />
            <button style={{marginTop:'10px'}}>Update Post </button>
        </form>
  )
}

export default EditPost
