const books = [
  {
    title: "To Kill a Mockingbird",
    genre: "Fiction",
    rating: 4.8,
    reviews: 19284,
    image: "https://covers.openlibrary.org/b/id/15089752-L.jpg",
    review: [
      "A deeply moving story that explores justice and human morality.",
      "Harper Lee's writing is timeless.",
      "An essential read for everyone.",
      "Atticus Finch is a true role model.",
      "Emotionally powerful and beautifully written.",
      "A profound tale of innocence and injustice."
    ]
  },
  {
    title: "1984",
    genre: "Fiction",
    rating: 4.7,
    reviews: 21870,
    image: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    review: [
      "A chilling depiction of a dystopian future.",
      "Orwell's warnings feel more relevant than ever.",
      "Dark, gripping, and eye-opening.",
      "A masterpiece of political fiction.",
      "Thought-provoking and disturbing.",
      "It leaves a lasting impact on the reader."
    ]
  },
  {
    title: "The Great Gatsby",
    genre: "Fiction",
    rating: 4.6,
    reviews: 15431,
    image: "https://cdn.penguin.co.in/wp-content/uploads/2022/01/9780143454212.jpg",
    review: [
      "A timeless classic about dreams and disillusionment.",
      "Beautifully poetic and tragic.",
      "Fitzgerald captures the Jazz Age perfectly.",
      "A tale of love and loss.",
      "Great symbolism and character development.",
      "The ending hits hard every time."
    ]
  },
  {
    title: "Pride and Prejudice",
    genre: "Fiction",
    rating: 4.9,
    reviews: 22914,
    image: "https://m.media-amazon.com/images/I/812wzoJvRLL._SY522_.jpg",
    review: [
      "A witty and romantic tale.",
      "Elizabeth Bennet is an unforgettable heroine.",
      "Jane Austen's best work.",
      "A story that never gets old.",
      "Brilliant social commentary.",
      "Full of charm and elegance."
    ]
  },
  {
    title: "Of Mice and Men",
    genre: "Fiction",
    rating: 4.5,
    reviews: 13875,
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Of_Mice_and_Men_%281937_1st_ed_dust_jacket%29.jpg",
    review: [
      "A heartbreaking story of friendship.",
      "Steinbeck's writing is simple yet powerful.",
      "Short but incredibly impactful.",
      "The ending is unforgettable.",
      "Raw and emotional storytelling.",
      "Explores deep themes of dreams and loneliness."
    ]
  },
  {
    title: "A Tale of Two Cities",
    genre: "Fiction",
    rating: 4.4,
    reviews: 17762,
    image: "https://m.media-amazon.com/images/I/813Yv-lescL._UF1000,1000_QL80_.jpg",
    review: [
      "An epic story of love and sacrifice.",
      "Dickens' prose is unmatched.",
      "Rich in historical detail.",
      "One of the greatest opening lines in literature.",
      "A story of redemption and courage.",
      "Emotionally and intellectually satisfying."
    ]
  },
  {
    title: "Jane Eyre",
    genre: "Fiction",
    rating: 4.7,
    reviews: 20083,
    image: "https://m.media-amazon.com/images/I/81EByBRD+vL._UF1000,1000_QL80_.jpg",
    review: [
      "A story of resilience and love.",
      "Charlotte Brontë creates a strong, complex heroine.",
      "Atmospheric and compelling.",
      "A tale of self-discovery and strength.",
      "Dark, romantic, and philosophical.",
      "Empowering and heartfelt."
    ]
  },
  {
    title: "Wuthering Heights",
    genre: "Fiction",
    rating: 4.3,
    reviews: 14791,
    image: "https://m.media-amazon.com/images/I/81-jFO1dm8L._UF1000,1000_QL80_.jpg",
    review: [
      "A dark and passionate love story.",
      "Heathcliff is unforgettable.",
      "Intense emotions and wild landscapes.",
      "Haunting and poetic.",
      "Tragic yet beautiful.",
      "A story that stirs the soul."
    ]
  },
  {
    title: "The Catcher in the Rye",
    genre: "Fiction",
    rating: 4.2,
    reviews: 16104,
    image: "https://m.media-amazon.com/images/I/8125BDk3l9L.jpg",
    review: [
      "An iconic coming-of-age novel.",
      "Holden Caulfield is a relatable character.",
      "Full of teenage angst and rebellion.",
      "A raw and honest voice.",
      "Still relevant today.",
      "A cult classic with depth."
    ]
  },
  {
    title: "Brave New World",
    genre: "Fiction",
    rating: 4.4,
    reviews: 14025,
    image: "https://m.media-amazon.com/images/I/81fiJzvcB2L._UF1000,1000_QL80_.jpg",
    review: [
      "A provocative dystopian vision.",
      "Raises important questions about technology.",
      "Huxley's world is hauntingly real.",
      "Disturbing and insightful.",
      "Philosophically rich.",
      "Fascinating ideas, chilling future."
    ]
  },
  // Fantasy
  {
    title: "Harry Potter and the Sorcerer's Stone",
    genre: "Fantasy",
    rating: 4.9,
    reviews: 30212,
    image: "https://rukminid2.flixcart.com/image/750/900/xif0q/book/6/t/7/harry-potter-and-the-sorcerer-s-stone-book-1-original-imah9b3wjbvvq2wf.jpeg?q=90&crop=false",
    review: [
      "A magical start to a beloved series.",
      "Introduces an unforgettable world.",
      "Perfect mix of mystery and magic.",
      "Charming and full of heart.",
      "The friendships are inspiring.",
      "A modern fantasy classic."
    ]
  },
  {
    title: "The Hobbit",
    genre: "Fantasy",
    rating: 4.8,
    reviews: 27987,
    image: "https://m.media-amazon.com/images/I/71jD4jMityL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "A delightful and whimsical adventure.",
      "Bilbo is a relatable and brave hero.",
      "Perfectly paced and rich in lore.",
      "Full of wonder and humor.",
      "A timeless tale for all ages.",
      "Tolkien’s storytelling is legendary."
    ]
  },
  {
    title: "The Fellowship of the Ring",
    genre: "Fantasy",
    rating: 4.9,
    reviews: 25974,
    image: "https://m.media-amazon.com/images/I/71Ep7UNeTtL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "The start of an epic journey.",
      "Deep themes of friendship and courage.",
      "Middle-earth feels real and immersive.",
      "Beautifully detailed and emotional.",
      "Timeless fantasy literature.",
      "A cornerstone of the genre."
    ]
  },
  {
    title: "A Game of Thrones",
    genre: "Fantasy",
    rating: 4.8,
    reviews: 30250,
    image: "https://m.media-amazon.com/images/I/71Jzezm8CBL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Dark, gritty, and unpredictable.",
      "Politics and fantasy woven perfectly.",
      "Deep, flawed, fascinating characters.",
      "Epic scope and sharp writing.",
      "Not for the faint of heart.",
      "Addictive and full of twists."
    ]
  },
  {
    title: "The Name of the Wind",
    genre: "Fantasy",
    rating: 4.7,
    reviews: 21450,
    image: "https://m.media-amazon.com/images/I/611iKJa7a-L.jpg",
    review: [
      "A lyrical and beautiful story.",
      "Kvothe is a compelling protagonist.",
      "Intricate magic system.",
      "Unfolds like a song.",
      "Captivating from the first page.",
      "Poetic and powerful."
    ]
  },
  {
    title: "Mistborn",
    genre: "Fantasy",
    rating: 4.6,
    reviews: 20115,
    image: "https://m.media-amazon.com/images/I/819QiGHVtbL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Clever plot with amazing twists.",
      "Unique metallic magic system.",
      "Vin is a strong and relatable hero.",
      "Fast-paced and thrilling.",
      "World-building is top notch.",
      "Sanderson delivers brilliance."
    ]
  },
  {
    title: "The Way of Kings",
    genre: "Fantasy",
    rating: 4.9,
    reviews: 19865,
    image: "https://m.media-amazon.com/images/I/71AcXT6kTBL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Epic in every sense.",
      "Incredible world and characters.",
      "Kaladin’s journey is unforgettable.",
      "Emotionally rich and intelligent.",
      "Massive, but worth the time.",
      "Sanderson’s magnum opus."
    ]
  },
  {
    title: "Eragon",
    genre: "Fantasy",
    rating: 4.5,
    reviews: 18300,
    image: "https://m.media-amazon.com/images/I/918oSs9qIqL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Great beginning to a dragon saga.",
      "Fun, fast-paced and magical.",
      "Good for young fantasy readers.",
      "Eragon and Saphira make a great team.",
      "Imaginative and adventurous.",
      "Feels like classic fantasy."
    ]
  },
  {
    title: "The Lion, the Witch and the Wardrobe",
    genre: "Fantasy",
    rating: 4.7,
    reviews: 21240,
    image: "https://cdn.kobo.com/book-images/967772eb-0819-4ebc-a375-e7276da1c101/1200/1200/False/the-lion-the-witch-and-the-wardrobe-the-chronicles-of-narnia-book-2.jpg",
    review: [
      "A magical tale with timeless themes.",
      "Aslan is a powerful symbol of hope.",
      "Great for both kids and adults.",
      "Captivating and filled with wonder.",
      "C.S. Lewis creates a world you’ll never forget.",
      "A heartwarming story of redemption."
    ]
  },
  {
    title: "The Golden Compass",
    genre: "Fantasy",
    rating: 4.4,
    reviews: 17932,
    image: "https://m.media-amazon.com/images/I/91FmxCUePvL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Dark, imaginative, and adventurous.",
      "Lyra is a fantastic lead character.",
      "Explores deep philosophical themes.",
      "Inventive world and daemons concept.",
      "Pullman builds a rich alternate universe.",
      "Bold and beautiful fantasy."
    ]
  },
  // Science Fiction
  {
    title: "Dune",
    genre: "Science Fiction",
    rating: 4.7,
    reviews: 28901,
    image: "https://m.media-amazon.com/images/I/913padSawdL._SY522_.jpg",
    review: [
      "A science fiction masterpiece.",
      "Incredible world-building and detail.",
      "Themes of politics and ecology are still relevant.",
      "Epic scope with unforgettable characters.",
      "A dense but rewarding read.",
      "Every chapter builds the legend."
    ]
  },
  {
    title: "Ender's Game",
    genre: "Science Fiction",
    rating: 4.6,
    reviews: 25342,
    image: "https://m.media-amazon.com/images/I/91T-14y8aTL.jpg",
    review: [
      "Thrilling and thought-provoking.",
      "Ender is a brilliant protagonist.",
      "Blends action with moral questions.",
      "One of the best military sci-fi books.",
      "Smart, emotional, and fast-paced.",
      "A gripping tale from start to finish."
    ]
  },
  {
    title: "The Martian",
    genre: "Science Fiction",
    rating: 4.8,
    reviews: 30101,
    image: "https://m.media-amazon.com/images/I/810W+zAp2DL._AC_UF1000,1000_QL80_DpWeblab_.jpg",
    review: [
      "Witty and scientifically accurate.",
      "Mark Watney is a hilarious survivor.",
      "Every setback is met with ingenuity.",
      "A rare blend of humor and hard science.",
      "Realistic space survival story.",
      "Keeps you hooked till the last page."
    ]
  },
  {
    title: "Neuromancer",
    genre: "Science Fiction",
    rating: 4.4,
    reviews: 18734,
    image: "https://m.media-amazon.com/images/I/81m-rJnUdRL.jpg",
    review: [
      "The origin of cyberpunk.",
      "Dark, sleek, and visionary.",
      "Complex but worth the ride.",
      "AI, hacking, and cyber warfare.",
      "Gibson’s language is dense and poetic.",
      "Still relevant in today’s tech world."
    ]
  },
  {
    title: "Snow Crash",
    genre: "Science Fiction",
    rating: 4.5,
    reviews: 19123,
    image: "https://m.media-amazon.com/images/I/81p4Y+0HzbL.jpg",
    review: [
      "Fast, funny, and futuristic.",
      "Stephenson nails digital culture.",
      "Smart satire with thrilling action.",
      "Inventive use of virtual reality.",
      "A chaotic but enjoyable ride.",
      "Mixes mythology with high-tech fun."
    ]
  },
  {
    title: "Fahrenheit 451",
    genre: "Science Fiction",
    rating: 4.6,
    reviews: 21845,
    image: "https://m.media-amazon.com/images/I/61sKsbPb5GL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Chilling look at censorship.",
      "Bradbury’s message is timeless.",
      "Disturbing yet beautifully written.",
      "Short but immensely powerful.",
      "Makes you appreciate freedom of thought.",
      "A classic dystopian warning."
    ]
  },
  {
    title: "Ready Player One",
    genre: "Science Fiction",
    rating: 4.7,
    reviews: 24567,
    image: "https://m.media-amazon.com/images/I/91Be3OR3f8L._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Packed with ‘80s nostalgia.",
      "The virtual world is brilliantly realized.",
      "High-stakes quest with clever puzzles.",
      "A treat for gamers and geeks.",
      "Wade Watts is a likable hero.",
      "Fun, fast, and imaginative."
    ]
  },
  {
    title: "Do Androids Dream of Electric Sheep?",
    genre: "Science Fiction",
    rating: 4.3,
    reviews: 17300,
    image: "https://m.media-amazon.com/images/I/71uN5sUHXiL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "Philosophical and deeply human.",
      "Explores the nature of empathy.",
      "Short but layered with meaning.",
      "A haunting vision of the future.",
      "Androids, identity, and morality.",
      "Basis for Blade Runner."
    ]
  },
  {
    title: "The Left Hand of Darkness",
    genre: "Science Fiction",
    rating: 4.4,
    reviews: 16233,
    image: "https://m.media-amazon.com/images/I/71XqE4caMNL.jpg",
    review: [
      "A deeply introspective sci-fi tale.",
      "Unique exploration of gender and society.",
      "Le Guin’s prose is poetic and powerful.",
      "Slow-paced but worth the depth.",
      "Political and emotional at once.",
      "Classic feminist science fiction."
    ]
  },
  {
    title: "Foundation",
    genre: "Science Fiction",
    rating: 4.5,
    reviews: 19101,
    image: "https://m.media-amazon.com/images/I/91ZYBjR+gYL._AC_UF1000,1000_QL80_.jpg",
    review: [
      "A groundbreaking space epic.",
      "Brilliant ideas about history and math.",
      "Short stories tied into a galactic vision.",
      "Seldon’s plan is genius storytelling.",
      "Asimov’s logic-driven sci-fi excels.",
      "A must-read for any sci-fi fan."
    ]
  }
];

export default books;
