import { useState } from "react"
import styles from "./bookList.module.css"

const BookList=()=>{

    const listOfBooks = [
        "Name of the Wind",
        "The Wise Man's Fear",
        "Kafka on the Shore",
        "The Master and the Margarita"
    ]

    const [books, setBooks] = useState(listOfBooks)
    const [newBook, setNewBook] = useState()

    const handleDelete = (clickedBook)=>{
        setBooks(books.filter((book) => book !== clickedBook))
    }

    const handleAddBook = (event)=>{
        const bookTitle = event.target.value.trim();
        const firstLetter = bookTitle.charAt(0).toUpperCase();
        const title = firstLetter + bookTitle.slice(1);

        setNewBook(title)
    }

    const addBookHandler = (event)=>{
        event.preventDefault();
        if(newBook){
            setBooks(prevBook=>[...prevBook, newBook])
        }
    }

    const searchBookHandler = (event)=>{
        event.preventDefault();
        const search = event.target.value.trim();

        setBooks(listOfBooks.filter((book) => book.toLowerCase().includes(search)))
    }

    return(
        <div className= {styles.wrapper}>
            <header>
                <div className={styles.pageBanner}>
                    <h1 className={styles.title}> Book Collections</h1>
                    <p>Books</p>
                    <form className={styles.searchBooks}>
                        <input type="text" onChange={searchBookHandler} placeholder="Search books..." />
                    </form>
                </div>
            </header>
            <div className={styles.bookList}>
                <h2 className={styles.title}>Books to Read</h2>
                <ul>
                {
                    books.map((book, index)=>(
                        <li key={index}>
                            <span className={styles.name}>{book}</span>
                            <span className={styles.delete} onClick={()=>handleDelete(book)}>delete</span>
                        </li>
                    ))
                }
                
                    {/* <li>
                       <span className={styles.name}>Name of the Wind</span>
                         <span className={styles.delete}>delete</span>
                     </li>
                     <li>
                         <span className={styles.name}>The Wise Man's Fear</span>
                         <span className={styles.delete}>delete</span>
                     </li>
                     <li>
                         <span className={styles.name}>Kafka on the Shore</span>
                         <span className={styles.delete}>delete</span>
                     </li>
                     <li>
                         <span className={styles.name}>The Master and the Margarita</span>
                         <span className={styles.delete}>delete</span>
                     </li> */}

                </ul> 
            </div>
            <form type="submit" onSubmit={addBookHandler} className={styles.addBook}>
                <input type="text" onChange={handleAddBook} placeholder="Add a book..." />
                <button>Add</button>
            </form>

        </div>
    )
}

export default BookList