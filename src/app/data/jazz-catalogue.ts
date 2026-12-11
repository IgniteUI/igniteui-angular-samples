export type JazzStyle = 'Vocal Jazz' | 'Afro Jazz' | 'Cool Jazz' | 'Latin Jazz' | 'Jazz Fusion';

export type ArtistStatus = 'On Tour' | 'In Studio' | 'On Break';

export type AlbumAward = 'Grammy winner' | 'Nominated';

export type SongType = 'Vocal' | 'Instrumental';

export interface JazzSong {
    ID: number;
    /** The track number on the album. */
    Number: number;
    Title: string;
    Composer: string;
    Type: SongType;
    /** In seconds. */
    Duration: number;
    Recorded: Date;
    /** Plays as a percent of the most played song of the album, 0 to 100. */
    Popularity: number;
    Plays: number;
    Rating: number;
    Likes: number;
}

export interface JazzAlbum {
    ID: number;
    Album: string;
    Label: string;
    /** The cover image file, or null when there is none. */
    Cover: string | null;
    Released: Date;
    Award: AlbumAward | null;
    /** In minutes. */
    Duration: number;
    Tracks: number;
    Rating: number;
    /** The formats it is sold in, for example 'LP, CD, Digital'. */
    Format: string;
    /** The lowest price, in euros. */
    Price: number;
    Sold: number;
    Favorite: boolean;
    Songs: JazzSong[];
}

export interface JazzArtist {
    ID: number;
    Artist: string;
    Instrument: string;
    /** The photo file, or null when there is none. */
    Photo: string | null;
    Style: JazzStyle;
    Origin: string;
    Debut: number;
    Status: ArtistStatus;
    TourStart: Date | null;
    TourEnd: Date | null;
    AlbumCount: number;
    GrammyWins: number;
    GrammyNominations: number;
    MonthlyListeners: number;
    /** The change of the monthly listeners, in percent. */
    ListenersChange: number;
    Rating: number;
    Favorite: boolean;
    Albums: JazzAlbum[];
}

export const JAZZ_ARTISTS: JazzArtist[] = [
    {
        ID: 1,
        Artist: 'Lena Marlowe',
        Instrument: 'Vocals',
        Photo: 'lena-marlowe.jpg',
        Style: 'Vocal Jazz',
        Origin: 'New Orleans, USA',
        Debut: 2009,
        Status: 'On Tour',
        TourStart: new Date('2026-11-05T00:00:00'),
        TourEnd: new Date('2026-12-19T00:00:00'),
        AlbumCount: 1,
        GrammyWins: 3,
        GrammyNominations: 8,
        MonthlyListeners: 2410000,
        ListenersChange: 6.3,
        Rating: 4.5,
        Favorite: true,
        Albums: [
            {
                ID: 1,
                Album: 'Moonlight on Delancey',
                Label: 'Nightjar Records',
                Cover: 'moonlight-on-delancey.jpg',
                Released: new Date('2025-02-14T00:00:00'),
                Award: 'Grammy winner',
                Duration: 26,
                Tracks: 5,
                Rating: 4.5,
                Format: 'LP, CD, Digital',
                Price: 10.99,
                Sold: 96500,
                Favorite: false,
                Songs: [
                    { ID: 1, Number: 1, Title: 'Lilac Skyline', Composer: 'Lena Marlowe', Type: 'Vocal', Duration: 348, Recorded: new Date('2024-09-16T00:00:00'), Popularity: 92, Plays: 9214570, Rating: 5, Likes: 27600 },
                    { ID: 2, Number: 2, Title: 'Fire Escape Lullaby', Composer: 'L. Marlowe, J. Abbott', Type: 'Vocal', Duration: 276, Recorded: new Date('2024-09-16T00:00:00'), Popularity: 75, Plays: 7468902, Rating: 4.5, Likes: 20900 },
                    { ID: 3, Number: 3, Title: 'Half Past Blue', Composer: 'Lena Marlowe', Type: 'Instrumental', Duration: 232, Recorded: new Date('2024-09-17T00:00:00'), Popularity: 50, Plays: 5126347, Rating: 4, Likes: 12800 },
                    { ID: 4, Number: 4, Title: 'Last Streetcar Home', Composer: 'L. Marlowe, J. Abbott', Type: 'Vocal', Duration: 374, Recorded: new Date('2024-09-17T00:00:00'), Popularity: 66, Plays: 6037815, Rating: 4.5, Likes: 16300 },
                    { ID: 5, Number: 5, Title: 'Paper Lantern Waltz', Composer: 'Lena Marlowe', Type: 'Vocal', Duration: 330, Recorded: new Date('2024-09-18T00:00:00'), Popularity: 33, Plays: 3104286, Rating: 4.5, Likes: 7400 }
                ]
            }
        ]
    },
    {
        ID: 2,
        Artist: 'Amara Okafor',
        Instrument: 'Tenor saxophone',
        Photo: 'amara-okafor.jpg',
        Style: 'Afro Jazz',
        Origin: 'Lagos, Nigeria',
        Debut: 2016,
        Status: 'In Studio',
        TourStart: new Date('2027-03-12T00:00:00'),
        TourEnd: new Date('2027-04-24T00:00:00'),
        AlbumCount: 3,
        GrammyWins: 1,
        GrammyNominations: 4,
        MonthlyListeners: 1870000,
        ListenersChange: 9.8,
        Rating: 5,
        Favorite: true,
        Albums: [
            {
                ID: 2,
                Album: 'Harbor Lights at Dawn',
                Label: 'Lantern Street Records',
                Cover: 'circles-at-blue-hour.jpg',
                Released: new Date('2024-03-08T00:00:00'),
                Award: 'Nominated',
                Duration: 41,
                Tracks: 4,
                Rating: 4.5,
                Format: 'LP, CD, Digital',
                Price: 9.99,
                Sold: 18400,
                Favorite: false,
                Songs: [
                    { ID: 6, Number: 1, Title: 'Hollow Serenade', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 493, Recorded: new Date('2023-07-12T00:00:00'), Popularity: 100, Plays: 1987363, Rating: 3, Likes: 5900 },
                    { ID: 7, Number: 2, Title: 'Sleepless Rain', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 613, Recorded: new Date('2023-07-12T00:00:00'), Popularity: 35, Plays: 695861, Rating: 4, Likes: 1900 },
                    { ID: 8, Number: 3, Title: 'Second Ferry', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 753, Recorded: new Date('2023-07-13T00:00:00'), Popularity: 60, Plays: 1198005, Rating: 3.5, Likes: 2900 },
                    { ID: 9, Number: 4, Title: 'Rain at Sundown', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 621, Recorded: new Date('2023-07-13T00:00:00'), Popularity: 95, Plays: 1889905, Rating: 4.5, Likes: 5200 }
                ]
            },
            {
                ID: 3,
                Album: 'The Quiet Hours',
                Label: 'Northlight Jazz',
                Cover: 'quiet-arithmetic.jpg',
                Released: new Date('2016-05-13T00:00:00'),
                Award: 'Grammy winner',
                Duration: 47,
                Tracks: 7,
                Rating: 5,
                Format: 'CD, Digital',
                Price: 7.99,
                Sold: 64200,
                Favorite: false,
                Songs: [
                    { ID: 10, Number: 1, Title: 'Gentle Garden', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 488, Recorded: new Date('2015-09-16T00:00:00'), Popularity: 100, Plays: 10555762, Rating: 4.5, Likes: 27400 },
                    { ID: 11, Number: 2, Title: 'The Easy Window', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 292, Recorded: new Date('2015-09-16T00:00:00'), Popularity: 59, Plays: 6239392, Rating: 3, Likes: 11900 },
                    { ID: 12, Number: 3, Title: 'Garden for Ines', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 294, Recorded: new Date('2015-09-17T00:00:00'), Popularity: 67, Plays: 7049028, Rating: 4.5, Likes: 13300 },
                    { ID: 13, Number: 4, Title: 'Silver Groove', Composer: 'A. Okafor, M. Laurent', Type: 'Instrumental', Duration: 351, Recorded: new Date('2015-09-17T00:00:00'), Popularity: 39, Plays: 4065727, Rating: 4, Likes: 12600 },
                    { ID: 14, Number: 5, Title: 'Dusty Footprints', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 621, Recorded: new Date('2015-09-18T00:00:00'), Popularity: 38, Plays: 3976769, Rating: 5, Likes: 8200 },
                    { ID: 15, Number: 6, Title: 'The Crimson Avenue', Composer: 'A. Okafor, M. Laurent', Type: 'Vocal', Duration: 323, Recorded: new Date('2015-09-18T00:00:00'), Popularity: 25, Plays: 2659049, Rating: 5, Likes: 5800 },
                    { ID: 16, Number: 7, Title: 'Morning at Twilight', Composer: 'Amara Okafor', Type: 'Vocal', Duration: 475, Recorded: new Date('2015-09-19T00:00:00'), Popularity: 24, Plays: 2484614, Rating: 4, Likes: 6600 }
                ]
            },
            {
                ID: 4,
                Album: 'Second Line Sketches',
                Label: 'Lantern Street Records',
                Cover: 'late-set-lullabies.jpg',
                Released: new Date('2020-10-22T00:00:00'),
                Award: 'Nominated',
                Duration: 52,
                Tracks: 8,
                Rating: 4,
                Format: 'LP, Digital',
                Price: 8.99,
                Sold: 27900,
                Favorite: false,
                Songs: [
                    { ID: 17, Number: 1, Title: 'Parade Rest', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 372, Recorded: new Date('2020-02-10T00:00:00'), Popularity: 66, Plays: 3845210, Rating: 4, Likes: 9600 },
                    { ID: 18, Number: 2, Title: 'Second Line Sketches', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 465, Recorded: new Date('2020-02-10T00:00:00'), Popularity: 100, Plays: 5902664, Rating: 5, Likes: 18200 },
                    { ID: 19, Number: 3, Title: 'Lagos to Tremé', Composer: 'A. Okafor, D. Reyes', Type: 'Vocal', Duration: 338, Recorded: new Date('2020-02-11T00:00:00'), Popularity: 50, Plays: 2764918, Rating: 4.5, Likes: 8400 },
                    { ID: 20, Number: 4, Title: 'Umbrella Dance', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 484, Recorded: new Date('2020-02-11T00:00:00'), Popularity: 66, Plays: 3874318, Rating: 4, Likes: 10100 },
                    { ID: 21, Number: 5, Title: 'Handkerchief Waltz', Composer: 'A. Okafor, D. Reyes', Type: 'Vocal', Duration: 291, Recorded: new Date('2020-02-12T00:00:00'), Popularity: 33, Plays: 2106733, Rating: 3.5, Likes: 5300 },
                    { ID: 22, Number: 6, Title: 'Rampart Street Rain', Composer: 'Amara Okafor', Type: 'Instrumental', Duration: 387, Recorded: new Date('2020-02-12T00:00:00'), Popularity: 33, Plays: 1962507, Rating: 4, Likes: 4700 },
                    { ID: 23, Number: 7, Title: 'Brass at Midnight', Composer: 'Traditional, arr. A. Okafor', Type: 'Instrumental', Duration: 439, Recorded: new Date('2020-02-13T00:00:00'), Popularity: 50, Plays: 2935871, Rating: 4, Likes: 7900 },
                    { ID: 24, Number: 8, Title: 'Last Call, First Light', Composer: 'Amara Okafor', Type: 'Vocal', Duration: 344, Recorded: new Date('2020-02-13T00:00:00'), Popularity: 25, Plays: 1254380, Rating: 3, Likes: 2600 }
                ]
            }
        ]
    },
    {
        ID: 3,
        Artist: 'Julien Moreau',
        Instrument: 'Piano',
        Photo: 'julien-moreau.jpg',
        Style: 'Cool Jazz',
        Origin: 'Paris, France',
        Debut: 1998,
        Status: 'On Break',
        TourStart: null,
        TourEnd: null,
        AlbumCount: 5,
        GrammyWins: 4,
        GrammyNominations: 11,
        MonthlyListeners: 1260000,
        ListenersChange: -1.4,
        Rating: 4,
        Favorite: false,
        Albums: [
            {
                ID: 5,
                Album: 'Side B Stories',
                Label: 'Lantern Street Records',
                Cover: 'side-b-stories.jpg',
                Released: new Date('2025-03-21T00:00:00'),
                Award: 'Nominated',
                Duration: 30,
                Tracks: 5,
                Rating: 4,
                Format: 'LP, Digital',
                Price: 9.99,
                Sold: 21600,
                Favorite: false,
                Songs: [
                    { ID: 25, Number: 1, Title: 'Porch Light', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 342, Recorded: new Date('2024-11-18T00:00:00'), Popularity: 66, Plays: 1284560, Rating: 4, Likes: 3400 },
                    { ID: 26, Number: 2, Title: 'The Long Way', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 378, Recorded: new Date('2024-11-18T00:00:00'), Popularity: 92, Plays: 1937204, Rating: 4.5, Likes: 5600 },
                    { ID: 27, Number: 3, Title: 'Tuesday Letters', Composer: 'Julien Moreau', Type: 'Vocal', Duration: 295, Recorded: new Date('2024-11-19T00:00:00'), Popularity: 75, Plays: 1512877, Rating: 4, Likes: 4200 },
                    { ID: 28, Number: 4, Title: 'Encore for Ida', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 441, Recorded: new Date('2024-11-19T00:00:00'), Popularity: 50, Plays: 968415, Rating: 3.5, Likes: 2500 },
                    { ID: 29, Number: 5, Title: 'Needle Drop', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 344, Recorded: new Date('2024-11-20T00:00:00'), Popularity: 50, Plays: 1105932, Rating: 4, Likes: 2900 }
                ]
            },
            {
                ID: 6,
                Album: 'Cocktails at Eight',
                Label: 'Lantern Street Records',
                Cover: 'cocktails-at-eight.jpg',
                Released: new Date('2021-10-15T00:00:00'),
                Award: 'Nominated',
                Duration: 34,
                Tracks: 6,
                Rating: 4,
                Format: 'LP, CD, Digital',
                Price: 8.99,
                Sold: 48300,
                Favorite: false,
                Songs: [
                    { ID: 30, Number: 1, Title: 'Cocktails at Eight', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 336, Recorded: new Date('2021-05-10T00:00:00'), Popularity: 92, Plays: 2846310, Rating: 4.5, Likes: 8100 },
                    { ID: 31, Number: 2, Title: 'Olive and Twist', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 288, Recorded: new Date('2021-05-10T00:00:00'), Popularity: 66, Plays: 1703452, Rating: 4, Likes: 4600 },
                    { ID: 32, Number: 3, Title: 'Velvet Rope', Composer: 'Julien Moreau', Type: 'Vocal', Duration: 372, Recorded: new Date('2021-05-11T00:00:00'), Popularity: 75, Plays: 2214069, Rating: 4, Likes: 6300 },
                    { ID: 33, Number: 4, Title: 'The Vesper Hour', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 354, Recorded: new Date('2021-05-11T00:00:00'), Popularity: 50, Plays: 1398725, Rating: 3.5, Likes: 3600 },
                    { ID: 34, Number: 5, Title: 'Last Round', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 400, Recorded: new Date('2021-05-12T00:00:00'), Popularity: 33, Plays: 1126840, Rating: 4, Likes: 2900 },
                    { ID: 35, Number: 6, Title: 'Coat Check Blues', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 290, Recorded: new Date('2021-05-12T00:00:00'), Popularity: 50, Plays: 1561973, Rating: 4, Likes: 4100 }
                ]
            },
            {
                ID: 7,
                Album: 'Ivory & Lilac',
                Label: 'Northlight Jazz',
                Cover: 'ivory-and-lilac.jpg',
                Released: new Date('2018-04-20T00:00:00'),
                Award: 'Grammy winner',
                Duration: 27,
                Tracks: 5,
                Rating: 4.5,
                Format: 'LP, CD, Digital',
                Price: 10.99,
                Sold: 87500,
                Favorite: false,
                Songs: [
                    { ID: 36, Number: 1, Title: 'Ivory & Lilac', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 365, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 92, Plays: 3912640, Rating: 5, Likes: 11800 },
                    { ID: 37, Number: 2, Title: 'Rue des Lilas', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 287, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 66, Plays: 2605318, Rating: 4.5, Likes: 7200 },
                    { ID: 38, Number: 3, Title: 'Eighty-Eight Keys', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 328, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 75, Plays: 2987455, Rating: 4.5, Likes: 8500 },
                    { ID: 39, Number: 4, Title: 'Pedal Tone', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 312, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 50, Plays: 1874209, Rating: 4, Likes: 4900 },
                    { ID: 40, Number: 5, Title: 'One Take Waltz', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 328, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 50, Plays: 2236781, Rating: 4.5, Likes: 6100 }
                ]
            },
            {
                ID: 8,
                Album: 'Brass & Blossoms',
                Label: 'Northlight Jazz',
                Cover: 'brass-and-blossoms.jpg',
                Released: new Date('2013-06-14T00:00:00'),
                Award: 'Nominated',
                Duration: 41,
                Tracks: 7,
                Rating: 3.5,
                Format: 'CD, Digital',
                Price: 6.99,
                Sold: 35200,
                Favorite: false,
                Songs: [
                    { ID: 41, Number: 1, Title: 'Brass & Blossoms', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 384, Recorded: new Date('2013-01-21T00:00:00'), Popularity: 92, Plays: 1684330, Rating: 4, Likes: 4400 },
                    { ID: 42, Number: 2, Title: 'Larkspur', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 310, Recorded: new Date('2013-01-21T00:00:00'), Popularity: 66, Plays: 1092517, Rating: 3.5, Likes: 2700 },
                    { ID: 43, Number: 3, Title: 'Petal Fall', Composer: 'Julien Moreau', Type: 'Vocal', Duration: 298, Recorded: new Date('2013-01-22T00:00:00'), Popularity: 75, Plays: 1356208, Rating: 3.5, Likes: 3500 },
                    { ID: 44, Number: 4, Title: 'Trumpet Vine', Composer: 'J. Moreau, C. Lambert', Type: 'Instrumental', Duration: 406, Recorded: new Date('2013-01-22T00:00:00'), Popularity: 50, Plays: 874961, Rating: 3, Likes: 2100 },
                    { ID: 45, Number: 5, Title: 'April in the Marais', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 332, Recorded: new Date('2013-01-23T00:00:00'), Popularity: 75, Plays: 1221745, Rating: 3.5, Likes: 3100 },
                    { ID: 46, Number: 6, Title: 'Second Bloom', Composer: 'Traditional, arr. J. Moreau', Type: 'Instrumental', Duration: 398, Recorded: new Date('2013-01-23T00:00:00'), Popularity: 92, Plays: 1508694, Rating: 4, Likes: 3900 },
                    { ID: 47, Number: 7, Title: 'Greenhouse Blues', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 332, Recorded: new Date('2013-01-24T00:00:00'), Popularity: 50, Plays: 702836, Rating: 3, Likes: 1600 }
                ]
            },
            {
                ID: 9,
                Album: 'Northern Études',
                Label: 'Northlight Jazz',
                Cover: 'northern-etudes.jpg',
                Released: new Date('2007-02-09T00:00:00'),
                Award: 'Grammy winner',
                Duration: 25,
                Tracks: 5,
                Rating: 4,
                Format: 'CD, Digital',
                Price: 7.99,
                Sold: 73900,
                Favorite: false,
                Songs: [
                    { ID: 48, Number: 1, Title: 'Étude in Grey', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 276, Recorded: new Date('2006-09-18T00:00:00'), Popularity: 92, Plays: 2418705, Rating: 4.5, Likes: 6800 },
                    { ID: 49, Number: 2, Title: 'First Snow', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 314, Recorded: new Date('2006-09-18T00:00:00'), Popularity: 75, Plays: 1835460, Rating: 4, Likes: 4900 },
                    { ID: 50, Number: 3, Title: 'Harbour Fog', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 302, Recorded: new Date('2006-09-19T00:00:00'), Popularity: 50, Plays: 1297318, Rating: 3.5, Likes: 3300 },
                    { ID: 51, Number: 4, Title: 'Long Blue Dusk', Composer: 'J. Moreau, C. Lambert', Type: 'Vocal', Duration: 288, Recorded: new Date('2006-09-19T00:00:00'), Popularity: 66, Plays: 1604927, Rating: 4, Likes: 4300 },
                    { ID: 52, Number: 5, Title: 'Étude for Ana', Composer: 'Julien Moreau', Type: 'Instrumental', Duration: 320, Recorded: new Date('2006-09-20T00:00:00'), Popularity: 66, Plays: 1462039, Rating: 4, Likes: 3800 }
                ]
            }
        ]
    },
    {
        ID: 4,
        Artist: 'Sofia Almeida',
        Instrument: 'Guitar',
        Photo: 'sofia-almeida.jpg',
        Style: 'Latin Jazz',
        Origin: 'São Paulo, Brazil',
        Debut: 2015,
        Status: 'On Tour',
        TourStart: new Date('2026-10-22T00:00:00'),
        TourEnd: new Date('2026-12-06T00:00:00'),
        AlbumCount: 2,
        GrammyWins: 0,
        GrammyNominations: 2,
        MonthlyListeners: 984000,
        ListenersChange: 4,
        Rating: 4,
        Favorite: false,
        Albums: [
            {
                ID: 10,
                Album: 'Verão Suave',
                Label: 'Maré Discos',
                Cover: 'verao-suave.jpg',
                Released: new Date('2026-06-12T00:00:00'),
                Award: 'Nominated',
                Duration: 28,
                Tracks: 6,
                Rating: 4,
                Format: 'LP, Digital',
                Price: 9.99,
                Sold: 14800,
                Favorite: false,
                Songs: [
                    { ID: 53, Number: 1, Title: 'Verão Suave', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 282, Recorded: new Date('2026-02-16T00:00:00'), Popularity: 92, Plays: 1846205, Rating: 4.5, Likes: 5200 },
                    { ID: 54, Number: 2, Title: 'Maré Baixa', Composer: 'S. Almeida, R. Duarte', Type: 'Vocal', Duration: 318, Recorded: new Date('2026-02-16T00:00:00'), Popularity: 75, Plays: 1402718, Rating: 4, Likes: 3800 },
                    { ID: 55, Number: 3, Title: 'Janela Aberta', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 246, Recorded: new Date('2026-02-17T00:00:00'), Popularity: 50, Plays: 973540, Rating: 4, Likes: 2500 },
                    { ID: 56, Number: 4, Title: 'Balanço Lento', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 334, Recorded: new Date('2026-02-17T00:00:00'), Popularity: 66, Plays: 1128364, Rating: 3.5, Likes: 3000 },
                    { ID: 57, Number: 5, Title: 'Água de Coco', Composer: 'S. Almeida, R. Duarte', Type: 'Vocal', Duration: 232, Recorded: new Date('2026-02-18T00:00:00'), Popularity: 92, Plays: 1587932, Rating: 4, Likes: 4400 },
                    { ID: 58, Number: 6, Title: 'Samba for Lia', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 268, Recorded: new Date('2026-02-18T00:00:00'), Popularity: 33, Plays: 764281, Rating: 4, Likes: 1900 }
                ]
            },
            {
                ID: 11,
                Album: 'Circles at Blue Hour',
                Label: 'Maré Discos',
                Cover: 'circles-at-blue-hour.jpg',
                Released: new Date('2019-09-20T00:00:00'),
                Award: 'Nominated',
                Duration: 19,
                Tracks: 4,
                Rating: 4,
                Format: 'CD, Digital',
                Price: 6.99,
                Sold: 22400,
                Favorite: false,
                Songs: [
                    { ID: 59, Number: 1, Title: 'Blue Hour', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 308, Recorded: new Date('2019-03-11T00:00:00'), Popularity: 92, Plays: 1215470, Rating: 4.5, Likes: 3300 },
                    { ID: 60, Number: 2, Title: 'Nylon and Rain', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 276, Recorded: new Date('2019-03-11T00:00:00'), Popularity: 66, Plays: 842916, Rating: 4, Likes: 2200 },
                    { ID: 61, Number: 3, Title: 'Vila Madalena', Composer: 'S. Almeida, R. Duarte', Type: 'Vocal', Duration: 292, Recorded: new Date('2019-03-12T00:00:00'), Popularity: 75, Plays: 1004385, Rating: 4, Likes: 2700 },
                    { ID: 62, Number: 4, Title: 'Paper Kites', Composer: 'Sofia Almeida', Type: 'Instrumental', Duration: 264, Recorded: new Date('2019-03-12T00:00:00'), Popularity: 50, Plays: 618702, Rating: 3.5, Likes: 1500 }
                ]
            }
        ]
    },
    {
        ID: 5,
        Artist: 'Kenji Morita',
        Instrument: 'Double bass',
        Photo: 'kenji-morita.jpg',
        Style: 'Jazz Fusion',
        Origin: 'Osaka, Japan',
        Debut: 2007,
        Status: 'In Studio',
        TourStart: new Date('2027-02-06T00:00:00'),
        TourEnd: new Date('2027-03-14T00:00:00'),
        AlbumCount: 1,
        GrammyWins: 1,
        GrammyNominations: 3,
        MonthlyListeners: 731000,
        ListenersChange: 0.8,
        Rating: 3.5,
        Favorite: false,
        Albums: [
            {
                ID: 12,
                Album: 'Late Set Lullabies',
                Label: 'Lantern Street Records',
                Cover: 'late-set-lullabies.jpg',
                Released: new Date('2019-10-11T00:00:00'),
                Award: 'Grammy winner',
                Duration: 43,
                Tracks: 7,
                Rating: 3.5,
                Format: 'LP, CD, Digital',
                Price: 8.99,
                Sold: 44600,
                Favorite: false,
                Songs: [
                    { ID: 63, Number: 1, Title: 'Late Set', Composer: 'Kenji Morita', Type: 'Instrumental', Duration: 378, Recorded: new Date('2019-06-10T00:00:00'), Popularity: 92, Plays: 1532480, Rating: 4, Likes: 4100 },
                    { ID: 64, Number: 2, Title: 'Two A.M. Lullaby', Composer: 'Kenji Morita', Type: 'Instrumental', Duration: 344, Recorded: new Date('2019-06-10T00:00:00'), Popularity: 75, Plays: 1186915, Rating: 3.5, Likes: 3100 },
                    { ID: 65, Number: 3, Title: 'Osaka Loop Line', Composer: 'K. Morita, H. Sato', Type: 'Instrumental', Duration: 412, Recorded: new Date('2019-06-11T00:00:00'), Popularity: 66, Plays: 1047362, Rating: 3.5, Likes: 2700 },
                    { ID: 66, Number: 4, Title: 'Walking the Low E', Composer: 'Kenji Morita', Type: 'Instrumental', Duration: 326, Recorded: new Date('2019-06-11T00:00:00'), Popularity: 50, Plays: 873204, Rating: 3, Likes: 2200 },
                    { ID: 67, Number: 5, Title: 'Train to Namba', Composer: 'K. Morita, H. Sato', Type: 'Vocal', Duration: 368, Recorded: new Date('2019-06-12T00:00:00'), Popularity: 92, Plays: 1418739, Rating: 4, Likes: 3800 },
                    { ID: 68, Number: 6, Title: 'Stool and Lamp', Composer: 'Kenji Morita', Type: 'Instrumental', Duration: 312, Recorded: new Date('2019-06-12T00:00:00'), Popularity: 50, Plays: 695128, Rating: 3, Likes: 1700 },
                    { ID: 69, Number: 7, Title: 'Closing Time Waltz', Composer: 'Kenji Morita', Type: 'Instrumental', Duration: 440, Recorded: new Date('2019-06-13T00:00:00'), Popularity: 66, Plays: 962573, Rating: 3.5, Likes: 2500 }
                ]
            }
        ]
    },
    {
        ID: 6,
        Artist: 'Nadia Rahimi',
        Instrument: 'Drums',
        Photo: 'nadia-rahimi.jpg',
        Style: 'Afro Jazz',
        Origin: 'Rotterdam, Netherlands',
        Debut: 2018,
        Status: 'On Tour',
        TourStart: new Date('2026-11-14T00:00:00'),
        TourEnd: new Date('2026-12-12T00:00:00'),
        AlbumCount: 3,
        GrammyWins: 0,
        GrammyNominations: 1,
        MonthlyListeners: 612000,
        ListenersChange: 12.5,
        Rating: 4,
        Favorite: false,
        Albums: [
            {
                ID: 13,
                Album: 'Quiet Arithmetic',
                Label: 'Northlight Jazz',
                Cover: 'quiet-arithmetic.jpg',
                Released: new Date('2026-04-17T00:00:00'),
                Award: 'Nominated',
                Duration: 44,
                Tracks: 8,
                Rating: 4,
                Format: 'LP, CD, Digital',
                Price: 10.99,
                Sold: 31700,
                Favorite: false,
                Songs: [
                    { ID: 70, Number: 1, Title: 'Long Division', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 336, Recorded: new Date('2025-10-13T00:00:00'), Popularity: 92, Plays: 2104870, Rating: 4.5, Likes: 5900 },
                    { ID: 71, Number: 2, Title: 'Prime Numbers', Composer: 'N. Rahimi, K. Osei', Type: 'Instrumental', Duration: 372, Recorded: new Date('2025-10-13T00:00:00'), Popularity: 75, Plays: 1652340, Rating: 4, Likes: 4500 },
                    { ID: 72, Number: 3, Title: 'Remainder Blues', Composer: 'Nadia Rahimi', Type: 'Vocal', Duration: 288, Recorded: new Date('2025-10-14T00:00:00'), Popularity: 66, Plays: 1438915, Rating: 4, Likes: 3800 },
                    { ID: 73, Number: 4, Title: 'Zero Sum', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 354, Recorded: new Date('2025-10-14T00:00:00'), Popularity: 50, Plays: 1187206, Rating: 3.5, Likes: 3100 },
                    { ID: 74, Number: 5, Title: 'Carry the One', Composer: 'N. Rahimi, K. Osei', Type: 'Vocal', Duration: 266, Recorded: new Date('2025-10-15T00:00:00'), Popularity: 92, Plays: 1875432, Rating: 4.5, Likes: 5200 },
                    { ID: 75, Number: 6, Title: 'Odd Meter', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 400, Recorded: new Date('2025-10-15T00:00:00'), Popularity: 50, Plays: 962718, Rating: 3.5, Likes: 2400 },
                    { ID: 76, Number: 7, Title: 'Common Time', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 308, Recorded: new Date('2025-10-16T00:00:00'), Popularity: 66, Plays: 1321594, Rating: 4, Likes: 3500 },
                    { ID: 77, Number: 8, Title: 'Square Root', Composer: 'N. Rahimi, K. Osei', Type: 'Instrumental', Duration: 316, Recorded: new Date('2025-10-16T00:00:00'), Popularity: 50, Plays: 1046283, Rating: 4, Likes: 2700 }
                ]
            },
            {
                ID: 14,
                Album: 'Bridge Lights',
                Label: 'Lantern Street Records',
                Cover: 'moonlight-on-delancey.jpg',
                Released: new Date('2022-09-23T00:00:00'),
                Award: null,
                Duration: 27,
                Tracks: 5,
                Rating: 4.5,
                Format: 'LP, Digital',
                Price: 8.99,
                Sold: 19300,
                Favorite: false,
                Songs: [
                    { ID: 78, Number: 1, Title: 'Bridge Lights', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 342, Recorded: new Date('2022-03-14T00:00:00'), Popularity: 92, Plays: 1742609, Rating: 5, Likes: 5000 },
                    { ID: 79, Number: 2, Title: 'Night Ferry', Composer: 'N. Rahimi, K. Osei', Type: 'Vocal', Duration: 294, Recorded: new Date('2022-03-14T00:00:00'), Popularity: 75, Plays: 1398172, Rating: 4.5, Likes: 3900 },
                    { ID: 80, Number: 3, Title: 'Maas at Midnight', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 366, Recorded: new Date('2022-03-15T00:00:00'), Popularity: 66, Plays: 1105846, Rating: 4.5, Likes: 3000 },
                    { ID: 81, Number: 4, Title: 'Harbour Cranes', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 318, Recorded: new Date('2022-03-15T00:00:00'), Popularity: 50, Plays: 874530, Rating: 4, Likes: 2300 },
                    { ID: 82, Number: 5, Title: 'Tram Line 7', Composer: 'N. Rahimi, K. Osei', Type: 'Instrumental', Duration: 300, Recorded: new Date('2022-03-16T00:00:00'), Popularity: 75, Plays: 1236417, Rating: 4.5, Likes: 3400 }
                ]
            },
            {
                ID: 15,
                Album: 'First Rotation',
                Label: 'Lantern Street Records',
                Cover: 'side-b-stories.jpg',
                Released: new Date('2019-03-15T00:00:00'),
                Award: null,
                Duration: 24,
                Tracks: 5,
                Rating: 3.5,
                Format: 'CD, Digital',
                Price: 6.99,
                Sold: 9800,
                Favorite: false,
                Songs: [
                    { ID: 83, Number: 1, Title: 'First Rotation', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 288, Recorded: new Date('2018-10-15T00:00:00'), Popularity: 92, Plays: 986240, Rating: 4, Likes: 2600 },
                    { ID: 84, Number: 2, Title: 'Kick, Snare, Home', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 312, Recorded: new Date('2018-10-15T00:00:00'), Popularity: 75, Plays: 742518, Rating: 3.5, Likes: 1900 },
                    { ID: 85, Number: 3, Title: 'Brushes and Rain', Composer: 'N. Rahimi, K. Osei', Type: 'Vocal', Duration: 276, Recorded: new Date('2018-10-16T00:00:00'), Popularity: 66, Plays: 648903, Rating: 3.5, Likes: 1700 },
                    { ID: 86, Number: 4, Title: 'Paradiddle', Composer: 'Nadia Rahimi', Type: 'Instrumental', Duration: 294, Recorded: new Date('2018-10-16T00:00:00'), Popularity: 50, Plays: 531276, Rating: 3, Likes: 1300 },
                    { ID: 87, Number: 5, Title: 'Count Me In', Composer: 'N. Rahimi, K. Osei', Type: 'Vocal', Duration: 270, Recorded: new Date('2018-10-17T00:00:00'), Popularity: 66, Plays: 598455, Rating: 3.5, Likes: 1500 }
                ]
            }
        ]
    },
    {
        ID: 7,
        Artist: 'Elias Brandt',
        Instrument: 'Vibraphone',
        Photo: 'elias-brandt.jpg',
        Style: 'Vocal Jazz',
        Origin: 'Stockholm, Sweden',
        Debut: 2001,
        Status: 'On Break',
        TourStart: null,
        TourEnd: null,
        AlbumCount: 1,
        GrammyWins: 2,
        GrammyNominations: 5,
        MonthlyListeners: 548000,
        ListenersChange: -0.6,
        Rating: 3.5,
        Favorite: false,
        Albums: [
            {
                ID: 16,
                Album: 'Slow Thaw',
                Label: 'Northlight Jazz',
                Cover: 'northern-etudes.jpg',
                Released: new Date('2019-11-08T00:00:00'),
                Award: 'Grammy winner',
                Duration: 26,
                Tracks: 5,
                Rating: 3.5,
                Format: 'LP, CD, Digital',
                Price: 9.99,
                Sold: 38400,
                Favorite: false,
                Songs: [
                    { ID: 88, Number: 1, Title: 'Slow Thaw', Composer: 'Elias Brandt', Type: 'Vocal', Duration: 324, Recorded: new Date('2019-05-13T00:00:00'), Popularity: 92, Plays: 1124680, Rating: 4, Likes: 3000 },
                    { ID: 89, Number: 2, Title: 'Four Mallets', Composer: 'Elias Brandt', Type: 'Instrumental', Duration: 286, Recorded: new Date('2019-05-13T00:00:00'), Popularity: 66, Plays: 742180, Rating: 3.5, Likes: 1900 },
                    { ID: 90, Number: 3, Title: 'Skerry Song', Composer: 'E. Brandt, L. Nyström', Type: 'Vocal', Duration: 338, Recorded: new Date('2019-05-14T00:00:00'), Popularity: 75, Plays: 912304, Rating: 3.5, Likes: 2400 },
                    { ID: 91, Number: 4, Title: 'Ice on Mälaren', Composer: 'Elias Brandt', Type: 'Instrumental', Duration: 302, Recorded: new Date('2019-05-14T00:00:00'), Popularity: 50, Plays: 562739, Rating: 3, Likes: 1400 },
                    { ID: 92, Number: 5, Title: 'Lantern in June', Composer: 'E. Brandt, L. Nyström', Type: 'Vocal', Duration: 310, Recorded: new Date('2019-05-15T00:00:00'), Popularity: 33, Plays: 398461, Rating: 3.5, Likes: 1000 }
                ]
            }
        ]
    },
    {
        ID: 8,
        Artist: 'Thandi Mokoena',
        Instrument: 'Trombone',
        Photo: 'thandi-mokoena.jpg',
        Style: 'Cool Jazz',
        Origin: 'Cape Town, South Africa',
        Debut: 2011,
        Status: 'In Studio',
        TourStart: new Date('2027-05-08T00:00:00'),
        TourEnd: new Date('2027-06-20T00:00:00'),
        AlbumCount: 4,
        GrammyWins: 1,
        GrammyNominations: 2,
        MonthlyListeners: 471000,
        ListenersChange: 3.2,
        Rating: 4.5,
        Favorite: true,
        Albums: [
            {
                ID: 17,
                Album: 'Cape Doctor',
                Label: 'Lantern Street Records',
                Cover: 'verao-suave.jpg',
                Released: new Date('2025-02-21T00:00:00'),
                Award: 'Nominated',
                Duration: 40,
                Tracks: 7,
                Rating: 4.5,
                Format: 'LP, CD, Digital',
                Price: 10.99,
                Sold: 26400,
                Favorite: false,
                Songs: [
                    { ID: 93, Number: 1, Title: 'Cape Doctor', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 370, Recorded: new Date('2024-08-12T00:00:00'), Popularity: 92, Plays: 1318450, Rating: 5, Likes: 3700 },
                    { ID: 94, Number: 2, Title: 'Southeaster', Composer: 'T. Mokoena, S. Dlamini', Type: 'Instrumental', Duration: 324, Recorded: new Date('2024-08-12T00:00:00'), Popularity: 75, Plays: 1042780, Rating: 4.5, Likes: 2900 },
                    { ID: 95, Number: 3, Title: 'Signal Hill', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 348, Recorded: new Date('2024-08-13T00:00:00'), Popularity: 66, Plays: 876215, Rating: 4.5, Likes: 2400 },
                    { ID: 96, Number: 4, Title: 'Kalk Bay Harbour', Composer: 'Thandi Mokoena', Type: 'Vocal', Duration: 296, Recorded: new Date('2024-08-13T00:00:00'), Popularity: 92, Plays: 1185630, Rating: 4, Likes: 3200 },
                    { ID: 97, Number: 5, Title: 'Windward', Composer: 'T. Mokoena, S. Dlamini', Type: 'Instrumental', Duration: 382, Recorded: new Date('2024-08-14T00:00:00'), Popularity: 50, Plays: 694308, Rating: 4.5, Likes: 1900 },
                    { ID: 98, Number: 6, Title: 'Lion\'s Head', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 340, Recorded: new Date('2024-08-14T00:00:00'), Popularity: 75, Plays: 958472, Rating: 5, Likes: 2700 },
                    { ID: 99, Number: 7, Title: 'Lee Side', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 340, Recorded: new Date('2024-08-15T00:00:00'), Popularity: 33, Plays: 512960, Rating: 4, Likes: 1400 }
                ]
            },
            {
                ID: 18,
                Album: 'Seven Positions',
                Label: 'Northlight Jazz',
                Cover: 'brass-and-blossoms.jpg',
                Released: new Date('2021-09-17T00:00:00'),
                Award: 'Grammy winner',
                Duration: 38,
                Tracks: 7,
                Rating: 4.5,
                Format: 'LP, Digital',
                Price: 9.99,
                Sold: 52800,
                Favorite: false,
                Songs: [
                    { ID: 100, Number: 1, Title: 'First Position', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 312, Recorded: new Date('2021-03-15T00:00:00'), Popularity: 92, Plays: 1764920, Rating: 5, Likes: 5100 },
                    { ID: 101, Number: 2, Title: 'Slide Home', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 288, Recorded: new Date('2021-03-15T00:00:00'), Popularity: 66, Plays: 1236415, Rating: 4.5, Likes: 3400 },
                    { ID: 102, Number: 3, Title: 'Brass Tacks', Composer: 'T. Mokoena, S. Dlamini', Type: 'Instrumental', Duration: 336, Recorded: new Date('2021-03-16T00:00:00'), Popularity: 92, Plays: 1487302, Rating: 4.5, Likes: 4200 },
                    { ID: 103, Number: 4, Title: 'Third Partial', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 364, Recorded: new Date('2021-03-16T00:00:00'), Popularity: 50, Plays: 842176, Rating: 4, Likes: 2200 },
                    { ID: 104, Number: 5, Title: 'Long Tones', Composer: 'Thandi Mokoena', Type: 'Vocal', Duration: 320, Recorded: new Date('2021-03-17T00:00:00'), Popularity: 66, Plays: 1093548, Rating: 4.5, Likes: 3000 },
                    { ID: 105, Number: 6, Title: 'Water Key Blues', Composer: 'T. Mokoena, S. Dlamini', Type: 'Instrumental', Duration: 344, Recorded: new Date('2021-03-17T00:00:00'), Popularity: 92, Plays: 1528690, Rating: 5, Likes: 4300 },
                    { ID: 106, Number: 7, Title: 'Seventh Position', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 316, Recorded: new Date('2021-03-18T00:00:00'), Popularity: 50, Plays: 968733, Rating: 4, Likes: 2600 }
                ]
            },
            {
                ID: 19,
                Album: 'Bo-Kaap Mornings',
                Label: 'Northlight Jazz',
                Cover: 'cocktails-at-eight.jpg',
                Released: new Date('2018-05-11T00:00:00'),
                Award: null,
                Duration: 24,
                Tracks: 5,
                Rating: 4.5,
                Format: 'CD, Digital',
                Price: 7.99,
                Sold: 18600,
                Favorite: false,
                Songs: [
                    { ID: 107, Number: 1, Title: 'Bo-Kaap Mornings', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 306, Recorded: new Date('2017-11-13T00:00:00'), Popularity: 92, Plays: 912640, Rating: 5, Likes: 2600 },
                    { ID: 108, Number: 2, Title: 'Rooibos', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 258, Recorded: new Date('2017-11-13T00:00:00'), Popularity: 75, Plays: 684275, Rating: 4.5, Likes: 1800 },
                    { ID: 109, Number: 3, Title: 'Painted Houses', Composer: 'T. Mokoena, S. Dlamini', Type: 'Vocal', Duration: 292, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 75, Plays: 758930, Rating: 4.5, Likes: 2000 },
                    { ID: 110, Number: 4, Title: 'Wale Street', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 280, Recorded: new Date('2017-11-14T00:00:00'), Popularity: 50, Plays: 496812, Rating: 4, Likes: 1300 },
                    { ID: 111, Number: 5, Title: 'Noon Gun', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 304, Recorded: new Date('2017-11-15T00:00:00'), Popularity: 66, Plays: 573406, Rating: 4.5, Likes: 1500 }
                ]
            },
            {
                ID: 20,
                Album: 'Slide Rule',
                Label: 'Lantern Street Records',
                Cover: 'ivory-and-lilac.jpg',
                Released: new Date('2014-10-09T00:00:00'),
                Award: null,
                Duration: 23,
                Tracks: 5,
                Rating: 4.5,
                Format: 'CD, Digital',
                Price: 6.99,
                Sold: 12300,
                Favorite: false,
                Songs: [
                    { ID: 112, Number: 1, Title: 'Slide Rule', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 284, Recorded: new Date('2014-04-14T00:00:00'), Popularity: 92, Plays: 648315, Rating: 4.5, Likes: 1700 },
                    { ID: 113, Number: 2, Title: 'First Draft', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 266, Recorded: new Date('2014-04-14T00:00:00'), Popularity: 66, Plays: 512780, Rating: 4.5, Likes: 1300 },
                    { ID: 114, Number: 3, Title: 'District Six', Composer: 'T. Mokoena, S. Dlamini', Type: 'Vocal', Duration: 302, Recorded: new Date('2014-04-15T00:00:00'), Popularity: 92, Plays: 734206, Rating: 5, Likes: 2000 },
                    { ID: 115, Number: 4, Title: 'Margin Notes', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 252, Recorded: new Date('2014-04-15T00:00:00'), Popularity: 50, Plays: 391548, Rating: 4, Likes: 1000 },
                    { ID: 116, Number: 5, Title: 'Graduation Day', Composer: 'Thandi Mokoena', Type: 'Instrumental', Duration: 276, Recorded: new Date('2014-04-16T00:00:00'), Popularity: 66, Plays: 456937, Rating: 4.5, Likes: 1200 }
                ]
            }
        ]
    },
    {
        ID: 9,
        Artist: 'Mateo Vargas',
        Instrument: 'Trumpet',
        Photo: 'mateo-vargas.jpg',
        Style: 'Jazz Fusion',
        Origin: 'Havana, Cuba',
        Debut: 2004,
        Status: 'On Tour',
        TourStart: new Date('2026-11-20T00:00:00'),
        TourEnd: new Date('2026-12-30T00:00:00'),
        AlbumCount: 2,
        GrammyWins: 2,
        GrammyNominations: 6,
        MonthlyListeners: 395000,
        ListenersChange: 1.9,
        Rating: 4,
        Favorite: false,
        Albums: [
            {
                ID: 21,
                Album: 'Clave and Chrome',
                Label: 'Lantern Street Records',
                Cover: 'moonlight-on-delancey.jpg',
                Released: new Date('2025-05-16T00:00:00'),
                Award: 'Grammy winner',
                Duration: 33,
                Tracks: 6,
                Rating: 4,
                Format: 'LP, CD, Digital',
                Price: 9.99,
                Sold: 29100,
                Favorite: false,
                Songs: [
                    { ID: 117, Number: 1, Title: 'Clave and Chrome', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 348, Recorded: new Date('2024-11-11T00:00:00'), Popularity: 92, Plays: 1096420, Rating: 4.5, Likes: 3000 },
                    { ID: 118, Number: 2, Title: 'Malecón at Dawn', Composer: 'M. Vargas, I. Fuentes', Type: 'Instrumental', Duration: 312, Recorded: new Date('2024-11-11T00:00:00'), Popularity: 75, Plays: 842715, Rating: 4, Likes: 2200 },
                    { ID: 119, Number: 3, Title: 'Guaguancó Circuit', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 380, Recorded: new Date('2024-11-12T00:00:00'), Popularity: 66, Plays: 687304, Rating: 4, Likes: 1800 },
                    { ID: 120, Number: 4, Title: 'Paper Fan', Composer: 'M. Vargas, I. Fuentes', Type: 'Vocal', Duration: 286, Recorded: new Date('2024-11-12T00:00:00'), Popularity: 92, Plays: 968152, Rating: 4, Likes: 2600 },
                    { ID: 121, Number: 5, Title: 'Valve Oil', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 324, Recorded: new Date('2024-11-13T00:00:00'), Popularity: 50, Plays: 524890, Rating: 3.5, Likes: 1300 },
                    { ID: 122, Number: 6, Title: 'Old Havana Static', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 330, Recorded: new Date('2024-11-13T00:00:00'), Popularity: 66, Plays: 756238, Rating: 4, Likes: 2000 }
                ]
            },
            {
                ID: 22,
                Album: 'Vedado Nights',
                Label: 'Northlight Jazz',
                Cover: 'quiet-arithmetic.jpg',
                Released: new Date('2016-08-19T00:00:00'),
                Award: 'Nominated',
                Duration: 21,
                Tracks: 4,
                Rating: 4,
                Format: 'CD, Digital',
                Price: 7.99,
                Sold: 16700,
                Favorite: false,
                Songs: [
                    { ID: 123, Number: 1, Title: 'Vedado Nights', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 336, Recorded: new Date('2016-02-15T00:00:00'), Popularity: 92, Plays: 734560, Rating: 4.5, Likes: 2000 },
                    { ID: 124, Number: 2, Title: 'Corner of 23rd', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 294, Recorded: new Date('2016-02-15T00:00:00'), Popularity: 66, Plays: 512348, Rating: 4, Likes: 1300 },
                    { ID: 125, Number: 3, Title: 'Abuela\'s Radio', Composer: 'M. Vargas, I. Fuentes', Type: 'Vocal', Duration: 318, Recorded: new Date('2016-02-16T00:00:00'), Popularity: 92, Plays: 618925, Rating: 4, Likes: 1600 },
                    { ID: 126, Number: 4, Title: 'Bus to Marianao', Composer: 'Mateo Vargas', Type: 'Instrumental', Duration: 312, Recorded: new Date('2016-02-16T00:00:00'), Popularity: 50, Plays: 403176, Rating: 3.5, Likes: 1000 }
                ]
            }
        ]
    },
    {
        ID: 10,
        Artist: 'Clara Whitfield',
        Instrument: 'Clarinet',
        Photo: 'clara-whitfield.jpg',
        Style: 'Latin Jazz',
        Origin: 'Chicago, USA',
        Debut: 1995,
        Status: 'On Break',
        TourStart: null,
        TourEnd: null,
        AlbumCount: 3,
        GrammyWins: 3,
        GrammyNominations: 7,
        MonthlyListeners: 268000,
        ListenersChange: -2.3,
        Rating: 3,
        Favorite: false,
        Albums: [
            {
                ID: 23,
                Album: 'Lake Effect',
                Label: 'Lantern Street Records',
                Cover: 'late-set-lullabies.jpg',
                Released: new Date('2012-10-12T00:00:00'),
                Award: 'Grammy winner',
                Duration: 39,
                Tracks: 7,
                Rating: 3,
                Format: 'LP, CD, Digital',
                Price: 8.99,
                Sold: 41500,
                Favorite: false,
                Songs: [
                    { ID: 127, Number: 1, Title: 'Lake Effect', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 350, Recorded: new Date('2012-04-16T00:00:00'), Popularity: 92, Plays: 642180, Rating: 3.5, Likes: 1700 },
                    { ID: 128, Number: 2, Title: 'Lower Wacker', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 312, Recorded: new Date('2012-04-16T00:00:00'), Popularity: 66, Plays: 418735, Rating: 3, Likes: 1100 },
                    { ID: 129, Number: 3, Title: 'Elevated', Composer: 'C. Whitfield, R. Ortiz', Type: 'Instrumental', Duration: 364, Recorded: new Date('2012-04-17T00:00:00'), Popularity: 75, Plays: 524906, Rating: 3, Likes: 1400 },
                    { ID: 130, Number: 4, Title: 'Off the Water', Composer: 'Clara Whitfield', Type: 'Vocal', Duration: 326, Recorded: new Date('2012-04-17T00:00:00'), Popularity: 92, Plays: 587412, Rating: 3.5, Likes: 1500 },
                    { ID: 131, Number: 5, Title: 'Blue Line North', Composer: 'C. Whitfield, R. Ortiz', Type: 'Instrumental', Duration: 340, Recorded: new Date('2012-04-18T00:00:00'), Popularity: 66, Plays: 396208, Rating: 2.5, Likes: 1000 },
                    { ID: 132, Number: 6, Title: 'Snow Day Mambo', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 318, Recorded: new Date('2012-04-18T00:00:00'), Popularity: 75, Plays: 471563, Rating: 3, Likes: 1200 },
                    { ID: 133, Number: 7, Title: 'Closing Set', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 330, Recorded: new Date('2012-04-19T00:00:00'), Popularity: 66, Plays: 388640, Rating: 2.5, Likes: 1000 }
                ]
            },
            {
                ID: 24,
                Album: 'Reed and Rumba',
                Label: 'Northlight Jazz',
                Cover: 'circles-at-blue-hour.jpg',
                Released: new Date('2004-03-19T00:00:00'),
                Award: 'Grammy winner',
                Duration: 26,
                Tracks: 5,
                Rating: 3.5,
                Format: 'CD, Digital',
                Price: 6.99,
                Sold: 57200,
                Favorite: false,
                Songs: [
                    { ID: 134, Number: 1, Title: 'Reed and Rumba', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 324, Recorded: new Date('2003-10-13T00:00:00'), Popularity: 92, Plays: 812460, Rating: 4, Likes: 2200 },
                    { ID: 135, Number: 2, Title: 'Clarinet Mambo', Composer: 'C. Whitfield, R. Ortiz', Type: 'Instrumental', Duration: 292, Recorded: new Date('2003-10-13T00:00:00'), Popularity: 75, Plays: 596318, Rating: 3.5, Likes: 1600 },
                    { ID: 136, Number: 3, Title: 'Humboldt Park', Composer: 'Clara Whitfield', Type: 'Vocal', Duration: 336, Recorded: new Date('2003-10-14T00:00:00'), Popularity: 92, Plays: 684902, Rating: 3.5, Likes: 1800 },
                    { ID: 137, Number: 4, Title: 'Licorice Stick', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 288, Recorded: new Date('2003-10-14T00:00:00'), Popularity: 50, Plays: 437255, Rating: 3, Likes: 1100 },
                    { ID: 138, Number: 5, Title: 'Second City Son', Composer: 'C. Whitfield, R. Ortiz', Type: 'Instrumental', Duration: 320, Recorded: new Date('2003-10-15T00:00:00'), Popularity: 66, Plays: 521730, Rating: 3.5, Likes: 1400 }
                ]
            },
            {
                ID: 25,
                Album: 'Pilsen Sketches',
                Label: 'Northlight Jazz',
                Cover: 'side-b-stories.jpg',
                Released: new Date('1997-09-26T00:00:00'),
                Award: 'Nominated',
                Duration: 24,
                Tracks: 5,
                Rating: 2.5,
                Format: 'CD, Digital',
                Price: 5.99,
                Sold: 23800,
                Favorite: false,
                Songs: [
                    { ID: 139, Number: 1, Title: 'Pilsen Sketches', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 298, Recorded: new Date('1997-03-10T00:00:00'), Popularity: 92, Plays: 384615, Rating: 3, Likes: 1000 },
                    { ID: 140, Number: 2, Title: '18th Street', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 276, Recorded: new Date('1997-03-10T00:00:00'), Popularity: 75, Plays: 271408, Rating: 2.5, Likes: 712 },
                    { ID: 141, Number: 3, Title: 'Murals', Composer: 'C. Whitfield, R. Ortiz', Type: 'Vocal', Duration: 302, Recorded: new Date('1997-03-11T00:00:00'), Popularity: 92, Plays: 326950, Rating: 2.5, Likes: 864 },
                    { ID: 142, Number: 4, Title: 'Paletas in July', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 280, Recorded: new Date('1997-03-11T00:00:00'), Popularity: 50, Plays: 198372, Rating: 2, Likes: 503 },
                    { ID: 143, Number: 5, Title: 'Blue Island Ave', Composer: 'Clara Whitfield', Type: 'Instrumental', Duration: 284, Recorded: new Date('1997-03-12T00:00:00'), Popularity: 66, Plays: 243186, Rating: 2.5, Likes: 628 }
                ]
            }
        ]
    }
];
