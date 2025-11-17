const comicsData = [
    {
        id: "001",
        title: "Amazing Spider-Man #1",
        publisher: "Marvel",
        character: "Spider-Man",
        genre: "Superhero",
        price: 329,
        releaseDate: "2024-01-15",
        coverImage: "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=400&h=600&fit=crop",
        synopsis: "Peter Parker returns to his roots as the Friendly Neighborhood Spider-Man! A new villain emerges in New York City, and only Spider-Man can stop them. Join us for an action-packed adventure that will leave you on the edge of your seat!",
        creators: {
            writer: "Dan Slott",
            artist: "Mark Bagley",
            colorist: "Edgar Delgado"
        },
        pages: 32,
        isNew: true,
        isPopular: true
    },
    {
        id: "002",
        title: "Batman: Dark Knight #75",
        publisher: "DC",
        character: "Batman",
        genre: "Superhero",
        price: 415,
        releaseDate: "2024-01-20",
        coverImage: "https://images.unsplash.com/photo-1601645191163-3fc0d5d64e35?w=400&h=600&fit=crop",
        synopsis: "The Dark Knight faces his most personal challenge yet as shadows from Bruce Wayne's past threaten to destroy everything he's built. Gotham City will never be the same after this groundbreaking issue!",
        creators: {
            writer: "Tom King",
            artist: "Tony S. Daniel",
            colorist: "Tomeu Morey"
        },
        pages: 40,
        isNew: true,
        isPopular: true
    },
    {
        id: "003",
        title: "X-Men: Mutant Genesis",
        publisher: "Marvel",
        character: "X-Men",
        genre: "Superhero",
        price: 415,
        releaseDate: "2024-02-01",
        coverImage: "not-loaded-books.jpg",
        synopsis: "A new era begins for Marvel's Merry Mutants! Professor X reunites the team to face an unprecedented threat to both humans and mutants alike. Featuring stunning artwork and explosive action!",
        creators: {
            writer: "Jonathan Hickman",
            artist: "Pepe Larraz",
            colorist: "Marte Gracia"
        },
        pages: 36,
        isNew: true,
        isPopular: true
    },
    {
        id: "004",
        title: "Superman: Man of Tomorrow #200",
        publisher: "DC",
        character: "Superman",
        genre: "Superhero",
        price: 499,
        releaseDate: "2024-01-25",
        coverImage: "https://images.unsplash.com/photo-1608889476561-6242cfdbf622?w=400&h=600&fit=crop",
        synopsis: "Clark Kent must make an impossible choice as Earth faces annihilation from a cosmic threat. This milestone issue celebrates 200 issues of Superman's greatest adventures with an oversized spectacular!",
        creators: {
            writer: "Brian Michael Bendis",
            artist: "Ivan Reis",
            colorist: "Alex Sinclair"
        },
        pages: 48,
        isNew: false,
        isPopular: true
    },
    {
        id: "005",
        title: "The Avengers #850",
        publisher: "Marvel",
        character: "Avengers",
        genre: "Superhero",
        price: 415,
        releaseDate: "2024-02-05",
        coverImage: "not-loaded-books.jpg",
        synopsis: "Earth's Mightiest Heroes assemble for their most dangerous mission yet! When reality itself begins to unravel, the Avengers must unite like never before to save existence.",
        creators: {
            writer: "Jason Aaron",
            artist: "Ed McGuinness",
            colorist: "Matthew Wilson"
        },
        pages: 32,
        isNew: true,
        isPopular: false
    },
    {
        id: "006",
        title: "Wonder Woman #800",
        publisher: "DC",
        character: "Wonder Woman",
        genre: "Superhero",
        price: 499,
        releaseDate: "2024-01-30",
        coverImage: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400&h=600&fit=crop",
        synopsis: "Diana Prince's greatest adventure begins as ancient gods return to reclaim Earth. An epic tale spanning the mythological and modern worlds, featuring breathtaking art and storytelling.",
        creators: {
            writer: "Gail Simone",
            artist: "Nicola Scott",
            colorist: "Romulo Fajardo Jr."
        },
        pages: 44,
        isNew: false,
        isPopular: true
    },
    {
        id: "007",
        title: "Saga Volume 1",
        publisher: "Image",
        character: "Original",
        genre: "Sci-Fi",
        price: 829,
        releaseDate: "2023-12-15",
        coverImage: "not-loaded-books.jpg",
        synopsis: "An epic space opera/fantasy series like no other! Star Wars meets Game of Thrones in this genre-bending tale of star-crossed lovers from enemy worlds. Winner of multiple Eisner Awards!",
        creators: {
            writer: "Brian K. Vaughan",
            artist: "Fiona Staples",
            colorist: "Fiona Staples"
        },
        pages: 160,
        isNew: false,
        isPopular: true
    },
    {
        id: "008",
        title: "The Walking Dead #193",
        publisher: "Image",
        character: "Original",
        genre: "Horror",
        price: 329,
        releaseDate: "2023-11-20",
        coverImage: "https://images.unsplash.com/photo-1578102718171-ec1f91680562?w=400&h=600&fit=crop",
        synopsis: "The epic conclusion to the greatest zombie saga ever told! Rick Grimes' journey comes to its shocking end in this landmark final issue. A must-read for all fans!",
        creators: {
            writer: "Robert Kirkman",
            artist: "Charlie Adlard",
            colorist: "Dave Stewart"
        },
        pages: 72,
        isNew: false,
        isPopular: false
    },
    {
        id: "009",
        title: "Invincible #144",
        publisher: "Image",
        character: "Original",
        genre: "Superhero",
        price: 249,
        releaseDate: "2023-10-10",
        coverImage: "not-loaded-books.jpg",
        synopsis: "Mark Grayson faces his final battle in this emotional conclusion to the Invincible saga. After 15 years of incredible storytelling, see how it all ends!",
        creators: {
            writer: "Robert Kirkman",
            artist: "Ryan Ottley",
            colorist: "Nathan Fairbairn"
        },
        pages: 40,
        isNew: false,
        isPopular: false
    },
    {
        id: "010",
        title: "Daredevil: Guardian Devil",
        publisher: "Marvel",
        character: "Daredevil",
        genre: "Superhero",
        price: 415,
        releaseDate: "2024-02-10",
        coverImage: "not-loaded-books.jpg",
        synopsis: "Matt Murdock's faith is tested when a mysterious woman leaves a baby in his care, claiming it's the second coming. But is it a blessing or the anti-christ? A modern classic!",
        creators: {
            writer: "Kevin Smith",
            artist: "Joe Quesada",
            colorist: "Richard Isanove"
        },
        pages: 32,
        isNew: true,
        isPopular: false
    },
    {
        id: "011",
        title: "The Flash: Rebirth #1",
        publisher: "DC",
        character: "Flash",
        genre: "Superhero",
        price: 329,
        releaseDate: "2024-02-12",
        coverImage: "not-loaded-books.jpg",
        synopsis: "Barry Allen returns to racing through the streets of Central City as the Fastest Man Alive! But his greatest enemy is waiting in the shadows of time itself.",
        creators: {
            writer: "Joshua Williamson",
            artist: "Carmine Di Giandomenico",
            colorist: "Ivan Plascencia"
        },
        pages: 32,
        isNew: true,
        isPopular: false
    },
    {
        id: "012",
        title: "Spawn #300",
        publisher: "Image",
        character: "Original",
        genre: "Horror",
        price: 665,
        releaseDate: "2023-12-20",
        coverImage: "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?w=400&h=600&fit=crop",
        synopsis: "The landmark 300th issue of Todd McFarlane's legendary series! Al Simmons faces his ultimate battle for the fate of his soul in this oversized spectacular featuring multiple artists!",
        creators: {
            writer: "Todd McFarlane",
            artist: "Todd McFarlane",
            colorist: "Peter Steigerwald"
        },
        pages: 72,
        isNew: false,
        isPopular: true
    }
];

// Make comicsData available globally
window.comicsData = comicsData;