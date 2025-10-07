import {cleanup, fireEvent, render, screen} from "@testing-library/react"
import {test, expect, beforeEach, afterEach} from "vitest"
import BookList from "../components/BookList";


beforeEach(()=>{
    render(<BookList/>)
})

afterEach(()=>{
    cleanup()
})

test("that the bookList rendered on the screen", ()=>{
    const listItem = screen.getAllByRole("listitem");
    expect(listItem.length).toBe(4)
})

test("that i can delete a book", ()=>{
    const deleteBtn = screen.getAllByText(/delete/i)
    fireEvent.click(deleteBtn[0])
    const listItem = screen.getAllByRole("listitem");
    expect(listItem.length).toBe(3)
})

test("that i can delete book two books from list", ()=>{
    const deleteBtn = screen.getAllByText(/delete/i)
    fireEvent.click(deleteBtn[0])
    fireEvent.click(deleteBtn[1])
    const listItem = screen.getAllByRole("listitem");
    expect(listItem.length).toBe(2)
})

test("that i can add a book to the list", ()=>{
    const input = screen.getByPlaceholderText(/Add a book/i)
    const addBookForm = input.closest("form")

    fireEvent.change(input, {target: {value: "Oliver Twist"}})
    fireEvent.submit(addBookForm)

    const result = screen.getByText("Oliver Twist")
    expect(result).toBeTruthy()
})

test("that i can search for book", ()=>{
    const input = screen.getByPlaceholderText
})