package dev.my_library.backend.controller;

import dev.my_library.backend.model.Book;
import dev.my_library.backend.service.BookService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {
    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAll() {
        return bookService.getAll();
    }

    @GetMapping
    public Optional<Book> getById(@RequestParam Long id) {
        return bookService.getById(id);
    }

    @PostMapping
    public Book create(@RequestBody Book book) {
        return bookService.save(book);
    }

    @DeleteMapping
    public void delete(@RequestBody Book book) {
        bookService.delete(book);
    }

    @DeleteMapping
    public void deleteById(@RequestParam Long id) {
        bookService.delete(id);
    }
}
