// Step 3: NewsProvider - keeps the news and gives them to the whole app through NewsContext.
// It is already used in main.jsx: <NewsProvider><App /></NewsProvider>

/**
 * Gives through the context: { stories, loading, addStory }
 *   stories  - the stories you created + the articles from the API (data.articles), the new ones first
 *   loading  - true while the API has not answered yet
 *   addStory - (story) => adds a new story to the top of stories (it is not sent to the API)
 */
import { useState } from 'react'
import { NEWS_URL } from '../config'
import useFetch from '../hooks/useFetch';
import { NewsContext } from './NewsContext' 
export default function NewsProvider({ children }) {
  // TODO: const { data, loading } = useFetch(NEWS_URL)   (NEWS_URL from ../config.js)
  // TODO: useState for the stories you create by hand
  // TODO: addStory(story) - puts the new story first
  // TODO: return <NewsContext.Provider value={{ stories, loading, addStory }}>{children}</NewsContext.Provider>
  
  const { data, loading } = useFetch(NEWS_URL)
  const { stories, setStories } = useState(data);

  const addStory = (story) => {
    setStories([story, ...stories]);
  }
  
  return <NewsContext.Provider value={{ stories, loading, addStory }}>{children}</NewsContext.Provider>
}
