import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book, BooksService } from '../services/books.service';
@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.scss',
})

export class Books implements OnInit {

  private service = inject(BooksService);
  lists = this.service.lists;
  newListName = '';
  showListForm = signal(false);
  totalBooks = this.service.allBooksCount;
  viewMode = signal<'all' | 'by-list'>('all');
  ngOnInit() {
    this.loadInitialData();
  }

  allBooks = computed(() => {
    return this.lists().flatMap(l => l.books || []);
  });

  async loadInitialData() {
    await this.service.loadListData();
  }

  addNewBookRow(listId: number) {
    this.service.addBookLocal(listId);
  }

  async saveNewBook(book: Book) {
    if (!book.title || !book.author) {
      alert('Please enter Title and Author');
      return;
    }
    await this.service.saveBookToApi(book);
  }

  async handleDeleteBook(listId: number, bookId: number) {
    await this.service.deleteBook(listId, bookId);
  }
  async addNewList() {
    await this.service.addList(this.newListName);
    this.showListForm = signal(false);
    this.newListName = '';
  }
  async removeList(id: number) {
    await this.service.deleteList(id);
  }
}
