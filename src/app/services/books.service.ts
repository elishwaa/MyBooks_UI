import { HttpClient } from '@angular/common/http';
import { Injectable, signal, computed, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
    listId: number;
}

export interface BookList {
    id: number;
    name: string;
    books: Book[];
}

@Injectable({ providedIn: 'root' })
export class BooksService {

    private http = inject(HttpClient);
    private baseUrl = 'http://localhost:58361/api/library';

    private _lists = signal<BookList[]>([]);
    readonly lists = this._lists.asReadonly();

    async loadListData() {
        try {
            const data = await firstValueFrom(
                this.http.get<BookList[]>(`${this.baseUrl}/all-lists`)
            );

            const listsWithBooks = await Promise.all(
                data.map(async (list) => {
                    const books = await firstValueFrom(
                        this.http.get<Book>(`${this.baseUrl}/${list.id}/books`)
                    );
                    return { ...list, books: Array.isArray(books) ? books : [] };
                })
            );

            this._lists.set(listsWithBooks);

        } catch (error) {
            console.error('Failed to load lists:', error);
        }
    }

    readonly allBooksCount = computed(() =>
        this._lists().reduce((acc, list) => acc + (list.books?.length || 0), 0)
    );

    async loadAllBookData() {
        const data = await firstValueFrom(this.http.get<BookList[]>(`${this.baseUrl}/all-books`));
        this._lists.set(data);
    }

    async addList(name: string) {
        const newList = { name };
        await firstValueFrom(this.http.post(`${this.baseUrl}/list/create`, newList));
        await this.loadListData();
    }

    async deleteList(listId: number) {
        await firstValueFrom(this.http.delete(`${this.baseUrl}/list/${listId}/delete`));

        this._lists.update(currentLists =>
            currentLists.filter(list => list.id !== listId)
        );
    }

    addBookLocal(listId: number) {
        this._lists.update(lists => lists.map(list => {
            if (list.id == listId) {
                const currentBooks = list.books || [];

                const draftBook: Book = {
                    id: 0,
                    title: '',
                    author: '',
                    year: 2026,
                    listId: listId
                };

                return { ...list, books: [...currentBooks, draftBook] };
            }
            return list;
        }));
    }

    async saveBookToApi(book: Book) {
        const payload = {
            title: book.title,
            author: book.author,
            year: book.year,
            listId: book.listId
        };

        await firstValueFrom(this.http.post(`${this.baseUrl}/${book.listId}/books/add`, payload));
        await this.loadListData();
    }

    async deleteBook(listId: number, bookId: number) {
        try {
            await firstValueFrom(this.http.delete(`${this.baseUrl}/${listId}/books/delete/${bookId}`));

            this._lists.update(lists => lists.map(list => {
                if (list.id === listId) {
                    return {
                        ...list,
                        books: list.books.filter(b => b.id !== bookId)
                    };
                }
                return list;
            }));
        } catch (error) {
            console.error("Book delete failed", error);
        }
    }
}