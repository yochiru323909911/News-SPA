/* eslint-disable no-unused-vars -- delete this line when you start writing the code */
// Step 7: CreateStory - a form to add a story by hand.
import { useEffect, useRef, useContext } from 'react'
import styles from './CreateStory.module.css'
import { input } from '@testing-library/user-event/dist/cjs/event/input.js';
import { NewsContext } from '../../context/NewsContext'

export default function CreateStory() {
  // TODO: const { addStory } = useContext(NewsContext)
  // TODO: a ref for every field: title, author, description, content, image (a file input)
  // TODO: a <form> with a <label> for every field (Title, Author, Description, Content, Image)
  //       and a submit button
  // TODO: on submit:
  //   - event.preventDefault()
  //   - read the values from ref.current.value, and the file from ref.current.files[0]
  //   - build a story object with the same fields as the API:
  //       { author, title, description, content, urlToImage }   (no file -> urlToImage: null)
  //   - addStory(story)
  //   - show the success message: "Story created successfully!"
  //   - clear the fields and put the cursor in the title field: titleRef.current.focus()
  const { addStory } = useContext(NewsContext)
  const title = useRef('');
  const author = useRef('');
  const description = useRef('');
  const content = useRef('');
  const image = useRef(null); 
  
  function handleSubmit(e) {
    e.preventDefault();
    const newStory = { 
      author: author.current.value, 
      title: title.current.value, 
      description: description.current.value, 
      content: content.current.value, 
      urlToImage: URL.createObjectURL(image.current.files[0])
    } 
    addStory(newStory);
    alert("Story created successfully!")
    title.current.value = '';
    author.current.value = '';
    description.current.value = '';
    content.current.value = '';
    image.current.value = null;
    title.current.focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          ref={title}
          id="title"
          type="text"
          value={title}
          onChange={e => title.current = e.target.value}
          required
        />
      </div>
      <div>
        <label htmlFor="author">Author</label>
        <input
          ref={author}
          id="author"
          type="text"
          value={author}
          onChange={e => author.current = e.target.value}
          required
        />
      </div>
      <div>
        <label htmlFor="description">Description</label>
        <input
          ref={description}
          id="description"
          type="text"
          value={description}
          onChange={e => description.current = e.target.value}
          required
        />
      </div>
      <div>
        <label htmlFor="content">Content</label>
        <textarea
          ref={content}
          id="content"
          value={content}
          onChange={e => content.current = e.target.value}
          rows={5}
          required
        />
      </div>
      <div>
        <label htmlFor="image">Image</label>
        <input
          ref={image}
          id="image"
          type="url"
          value={image}
          onChange={(e) => image.current = e.target.value}
        />
      </div>
      <button type="submit">Submit</button>
    </form>);
}
