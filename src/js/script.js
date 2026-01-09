class BooksList {
	constructor() {
		this.initData();
		this.getElements();
		this.render();
		this.initActions();
	}

	initData() {
		this.data = dataSource.books;
		this.favoriteBooks = [];
		this.filters = {};
	}

	getElements() {
		this.templateSource = document.getElementById('template-book').innerHTML;
		this.template = Handlebars.compile(this.templateSource);

		this.booksList = document.querySelector('.books-list');
		this.filterForm = document.querySelector('.filters');
	}

	render() {
		this.booksList.innerHTML = '';

		this.data.forEach((book) => {
			const rating = book.rating;
			const ratingWidth = rating * 10;
			const ratingBgc = this.determineRatingBgc(rating);

			const bookData = {
				...book,
				ratingWidth: ratingWidth,
				ratingBgc: ratingBgc,
			};

			const bookHTML = this.template(bookData);

			const bookElement = document.createElement('div');
			bookElement.innerHTML = bookHTML;

			this.booksList.appendChild(bookElement.firstElementChild);
		});
	}

	initActions() {
		this.booksList.addEventListener('click', (event) => {
			const bookImage = event.target.closest('.book__image');

			if (!bookImage) return;

			event.preventDefault();
			bookImage.classList.toggle('favorite');

			const bookId = bookImage.dataset.id;
			this.favoriteBooks.push(bookId);
		});

		this.filterForm.addEventListener('change', (event) => {
			const checkbox = event.target;

			if (checkbox.name === 'filter') {
				if (checkbox.checked) {
					this.filters[checkbox.value] = true;
				} else {
					delete this.filters[checkbox.value];
				}
				this.filterBooks();
			}
		});
	}

	filterBooks() {
		for (const bookData of this.data) {
			let shouldBeHidden = false;

			for (const filterName in this.filters) {
				if (!bookData.details[filterName]) {
					shouldBeHidden = true;
					break;
				}
			}

			const bookElement = document.querySelector(
				`.book__image[data-id="${bookData.id}"]`
			);

			if (shouldBeHidden) {
				bookElement.classList.add('hidden');
			} else {
				bookElement.classList.remove('hidden');
			}
		}
	}

	determineRatingBgc(rating) {
		if (rating < 6) {
			return 'linear-gradient(to bottom, #fefcea 0%, #f1da36 100%)';
		} else if (rating > 6 && rating <= 8) {
			return 'linear-gradient(to bottom, #b4df5b 0%, #b4df5b 100%)';
		} else if (rating > 8 && rating <= 9) {
			return 'linear-gradient(to bottom, #299a0b 0%, #299a0b 100%)';
		} else if (rating > 9) {
			return 'linear-gradient(to bottom, #ff0084 0%, #ff0084 100%)';
		}
	}
}

const app = new BooksList();
