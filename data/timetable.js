window.SHINKANSEN_TIMETABLE = {
  "schemaVersion": 1,
  "datasetId": "tokaido-sanyo-shinkansen-including-short-services-2026-12-21-2027-03-12",
  "updatedAt": "2026-12-27",
  "validFrom": "2026-03-14",
  "snapshotMonth": "2027-01",
  "scope": "Tokaido Shinkansen including through services and short workings",
  "notes": [
    "This dataset is a reusable static snapshot for the MVP.",
    "Times are based on public timetable references and should be treated as scheduled/basic timetable data.",
    "Includes extra trains and operating days within operatingPeriod. Delays and platform changes are not modeled.",
    "JR East station and train calendars are supplemented by JR Central basic schedules and JR West train details for short workings and additional trains.",
    "The Tokaido Shinkansen timetable revision announced for March 13, 2027 is not reflected."
  ],
  "sources": [
    {
      "name": "JR Central Shinkansen Timetable",
      "url": "https://global.jr-central.co.jp/en/info/timetable/index.html"
    },
    {
      "name": "JR Central Tokaido/Sanyo Shinkansen timetable guidance",
      "url": "https://railway.jr-central.co.jp/jikoku/index.html"
    },
    {
      "name": "JR Central Tours seat guide",
      "url": "https://travel.jr-central.co.jp/plan/tokushu/shinkansen/seat/"
    },
    {
      "name": "JR East January 2027 Tokaido Shinkansen station and train timetables",
      "url": "https://timetables.jreast.co.jp/en/2701/timetable/tt0888/0888010.html"
    }
  ],
  "stations": [
    {
      "id": "Tokyo",
      "ja": "東京",
      "en": "Tokyo"
    },
    {
      "id": "Shinagawa",
      "ja": "品川",
      "en": "Shinagawa"
    },
    {
      "id": "Shin-Yokohama",
      "ja": "新横浜",
      "en": "Shin-Yokohama"
    },
    {
      "id": "Odawara",
      "ja": "小田原",
      "en": "Odawara"
    },
    {
      "id": "Atami",
      "ja": "熱海",
      "en": "Atami"
    },
    {
      "id": "Mishima",
      "ja": "三島",
      "en": "Mishima"
    },
    {
      "id": "Shin-Fuji",
      "ja": "新富士",
      "en": "Shin-Fuji"
    },
    {
      "id": "Shizuoka",
      "ja": "静岡",
      "en": "Shizuoka"
    },
    {
      "id": "Kakegawa",
      "ja": "掛川",
      "en": "Kakegawa"
    },
    {
      "id": "Hamamatsu",
      "ja": "浜松",
      "en": "Hamamatsu"
    },
    {
      "id": "Toyohashi",
      "ja": "豊橋",
      "en": "Toyohashi"
    },
    {
      "id": "Mikawa-Anjo",
      "ja": "三河安城",
      "en": "Mikawa-Anjo"
    },
    {
      "id": "Nagoya",
      "ja": "名古屋",
      "en": "Nagoya"
    },
    {
      "id": "Gifu-Hashima",
      "ja": "岐阜羽島",
      "en": "Gifu-Hashima"
    },
    {
      "id": "Maibara",
      "ja": "米原",
      "en": "Maibara"
    },
    {
      "id": "Kyoto",
      "ja": "京都",
      "en": "Kyoto"
    },
    {
      "id": "Shin-Osaka",
      "ja": "新大阪",
      "en": "Shin-Osaka"
    },
    {
      "id": "Shin-Kobe",
      "ja": "新神戸",
      "en": "Shin-Kobe"
    },
    {
      "id": "Nishi-Akashi",
      "ja": "西明石",
      "en": "Nishi-Akashi"
    },
    {
      "id": "Himeji",
      "ja": "姫路",
      "en": "Himeji"
    },
    {
      "id": "Aioi",
      "ja": "相生",
      "en": "Aioi"
    },
    {
      "id": "Okayama",
      "ja": "岡山",
      "en": "Okayama"
    },
    {
      "id": "Fukuyama",
      "ja": "福山",
      "en": "Fukuyama"
    },
    {
      "id": "Hiroshima",
      "ja": "広島",
      "en": "Hiroshima"
    },
    {
      "id": "Tokuyama",
      "ja": "徳山",
      "en": "Tokuyama"
    },
    {
      "id": "Shin-Yamaguchi",
      "ja": "新山口",
      "en": "Shin-Yamaguchi"
    },
    {
      "id": "Kokura",
      "ja": "小倉",
      "en": "Kokura"
    },
    {
      "id": "Hakata",
      "ja": "博多",
      "en": "Hakata"
    },
    {
      "id": "Higashi-Hiroshima",
      "ja": "Higashi-Hiroshima",
      "en": "Higashi-Hiroshima"
    },
    {
      "id": "Mihara",
      "ja": "Mihara",
      "en": "Mihara"
    },
    {
      "id": "Shin-Kurashiki",
      "ja": "Shin-Kurashiki",
      "en": "Shin-Kurashiki"
    },
    {
      "id": "Shin-Onomichi",
      "ja": "Shin-Onomichi",
      "en": "Shin-Onomichi"
    },
    {
      "id": "Shin-Shimonoseki",
      "ja": "新下関",
      "en": "Shin-Shimonoseki"
    }
  ],
  "fujiOffsetsMinutes": {
    "west": {
      "Tokyo": 45,
      "Shinagawa": 38,
      "Shin-Yokohama": 26,
      "Mishima": 7,
      "Shin-Fuji": 0,
      "Shizuoka": -13,
      "Nagoya": -50,
      "Kyoto": -90,
      "Shin-Osaka": -105,
      "Hakata": -255,
      "Odawara": 18,
      "Atami": 12,
      "Kakegawa": -25,
      "Hamamatsu": -33,
      "Toyohashi": -42,
      "Mikawa-Anjo": -47,
      "Gifu-Hashima": -58,
      "Maibara": -72,
      "Shin-Kobe": -118,
      "Himeji": -135,
      "Aioi": -150,
      "Okayama": -170,
      "Fukuyama": -190,
      "Hiroshima": -220,
      "Shin-Yamaguchi": -238,
      "Tokuyama": -244,
      "Kokura": -250
    },
    "east": {
      "Hakata": 255,
      "Shin-Osaka": 105,
      "Kyoto": 90,
      "Nagoya": 50,
      "Shizuoka": 13,
      "Shin-Fuji": 0,
      "Mishima": -7,
      "Shin-Yokohama": -26,
      "Shinagawa": -38,
      "Tokyo": -45,
      "Odawara": -18,
      "Atami": -12,
      "Kakegawa": 25,
      "Hamamatsu": 33,
      "Toyohashi": 42,
      "Mikawa-Anjo": 47,
      "Gifu-Hashima": 58,
      "Maibara": 72,
      "Shin-Kobe": 118,
      "Himeji": 135,
      "Aioi": 150,
      "Okayama": 170,
      "Fukuyama": 190,
      "Hiroshima": 220,
      "Shin-Yamaguchi": 238,
      "Tokuyama": 244,
      "Kokura": 250
    }
  },
  "arrivalsSource": {
    "name": "JR East timetable (English), train pages reached from the Shinagawa and Shin-Yokohama Tokaido Shinkansen station timetables",
    "url": "https://timetables.jreast.co.jp/en/timetable/list0788.html",
    "edition": "2701",
    "fetchedAt": "2026-12-26"
  },
  "operatingPeriod": {
    "from": "2026-12-21",
    "to": "2027-03-12"
  },
  "trains": [
    {
      "type": "Nozomi",
      "number": 2,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "06:00",
        "Kokura": "06:18",
        "Shin-Yamaguchi": "06:36",
        "Hiroshima": "07:08",
        "Okayama": "07:44",
        "Shin-Kobe": "08:16",
        "Shin-Osaka": "08:30",
        "Kyoto": "08:45",
        "Nagoya": "09:20",
        "Shin-Yokohama": "10:38",
        "Shinagawa": "10:50",
        "Tokyo": "10:57"
      },
      "arrivals": {
        "Kokura": "06:17",
        "Shin-Yamaguchi": "06:35",
        "Hiroshima": "07:07",
        "Okayama": "07:43",
        "Shin-Kobe": "08:15",
        "Shin-Osaka": "08:28",
        "Kyoto": "08:43",
        "Nagoya": "09:19",
        "Shin-Yokohama": "10:37",
        "Shinagawa": "10:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019872.html"
    },
    {
      "type": "Nozomi",
      "number": 68,
      "direction": "east",
      "originStation": "Himeji",
      "destination": "Tokyo",
      "times": {
        "Himeji": "06:00",
        "Shin-Kobe": "06:19",
        "Shin-Osaka": "06:33",
        "Kyoto": "06:47",
        "Nagoya": "07:22",
        "Shin-Yokohama": "08:40",
        "Shinagawa": "08:51",
        "Tokyo": "08:57"
      },
      "arrivals": {
        "Shin-Kobe": "06:18",
        "Shin-Osaka": "06:31",
        "Kyoto": "06:46",
        "Nagoya": "07:21",
        "Shin-Yokohama": "08:39",
        "Shinagawa": "08:50"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089291.html"
    },
    {
      "type": "Nozomi",
      "number": 74,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:00",
        "Fukuyama": "06:25",
        "Okayama": "06:42",
        "Shin-Kobe": "07:16",
        "Shin-Osaka": "07:30",
        "Kyoto": "07:45",
        "Nagoya": "08:20",
        "Shin-Yokohama": "09:38",
        "Shinagawa": "09:50",
        "Tokyo": "09:57"
      },
      "arrivals": {
        "Fukuyama": "06:24",
        "Okayama": "06:41",
        "Shin-Kobe": "07:15",
        "Shin-Osaka": "07:28",
        "Kyoto": "07:43",
        "Nagoya": "08:19",
        "Shin-Yokohama": "09:37",
        "Shinagawa": "09:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089201.html"
    },
    {
      "type": "Nozomi",
      "number": 230,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:00",
        "Kyoto": "06:14",
        "Nagoya": "06:49",
        "Shin-Yokohama": "08:06",
        "Shinagawa": "08:17",
        "Tokyo": "08:23"
      },
      "arrivals": {
        "Kyoto": "06:13",
        "Nagoya": "06:48",
        "Shin-Yokohama": "08:05",
        "Shinagawa": "08:16"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026431.html"
    },
    {
      "type": "Nozomi",
      "number": 66,
      "direction": "east",
      "originStation": "Nishi-Akashi",
      "destination": "Tokyo",
      "times": {
        "Nishi-Akashi": "06:01",
        "Shin-Kobe": "06:10",
        "Shin-Osaka": "06:24",
        "Kyoto": "06:38",
        "Nagoya": "07:13",
        "Shin-Yokohama": "08:33",
        "Shinagawa": "08:45",
        "Tokyo": "08:51"
      },
      "arrivals": {
        "Shin-Kobe": "06:09",
        "Shin-Osaka": "06:22",
        "Kyoto": "06:37",
        "Nagoya": "07:12",
        "Shin-Yokohama": "08:32",
        "Shinagawa": "08:44"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089301.html"
    },
    {
      "type": "Nozomi",
      "number": 70,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "06:01",
        "Himeji": "06:21",
        "Shin-Kobe": "06:37",
        "Shin-Osaka": "06:51",
        "Kyoto": "07:06",
        "Nagoya": "07:41",
        "Shin-Yokohama": "08:57",
        "Shinagawa": "09:09",
        "Tokyo": "09:15"
      },
      "arrivals": {
        "Himeji": "06:20",
        "Shin-Kobe": "06:36",
        "Shin-Osaka": "06:49",
        "Kyoto": "07:04",
        "Nagoya": "07:40",
        "Shin-Yokohama": "08:56",
        "Shinagawa": "09:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089281.html"
    },
    {
      "type": "Nozomi",
      "number": 300,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:02",
        "Kyoto": "06:16",
        "Nagoya": "06:51",
        "Shin-Yokohama": "08:09",
        "Shinagawa": "08:20",
        "Tokyo": "08:26"
      },
      "arrivals": {
        "Kyoto": "06:15",
        "Nagoya": "06:50",
        "Shin-Yokohama": "08:08",
        "Shinagawa": "08:19"
      },
      "days": "ffc713cf9f3e78fc70000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021591.html"
    },
    {
      "type": "Nozomi",
      "number": 548,
      "direction": "east",
      "originStation": "Kyoto",
      "destination": "Tokyo",
      "times": {
        "Kyoto": "06:03",
        "Nagoya": "06:37",
        "Shin-Yokohama": "07:55",
        "Shinagawa": "08:06",
        "Tokyo": "08:12"
      },
      "arrivals": {
        "Nagoya": "06:36",
        "Shin-Yokohama": "07:54",
        "Shinagawa": "08:05"
      },
      "days": "8407122850a14a8448000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177051.html"
    },
    {
      "type": "Nozomi",
      "number": 302,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:08",
        "Kyoto": "06:22",
        "Nagoya": "06:56",
        "Shin-Yokohama": "08:16",
        "Shinagawa": "08:27",
        "Tokyo": "08:33"
      },
      "arrivals": {
        "Kyoto": "06:21",
        "Nagoya": "06:55",
        "Shin-Yokohama": "08:15",
        "Shinagawa": "08:26"
      },
      "days": "000400000000002000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021601.html"
    },
    {
      "type": "Hikari",
      "number": 634,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:11",
        "Kyoto": "06:25",
        "Maibara": "06:47",
        "Gifu-Hashima": "07:05",
        "Nagoya": "07:16",
        "Hamamatsu": "07:50",
        "Shizuoka": "08:12",
        "Shin-Yokohama": "08:51",
        "Shinagawa": "09:02",
        "Tokyo": "09:09"
      },
      "arrivals": {
        "Kyoto": "06:24",
        "Maibara": "06:44",
        "Gifu-Hashima": "07:00",
        "Nagoya": "07:14",
        "Hamamatsu": "07:45",
        "Shizuoka": "08:10",
        "Shin-Yokohama": "08:50",
        "Shinagawa": "09:01"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062301.html"
    },
    {
      "type": "Nozomi",
      "number": 232,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:15",
        "Kyoto": "06:29",
        "Nagoya": "07:03",
        "Shin-Yokohama": "08:21",
        "Shinagawa": "08:33",
        "Tokyo": "08:39"
      },
      "arrivals": {
        "Kyoto": "06:28",
        "Nagoya": "07:02",
        "Shin-Yokohama": "08:20",
        "Shinagawa": "08:32"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026421.html"
    },
    {
      "type": "Kodama",
      "number": 900,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "06:17",
        "Atami": "06:25",
        "Odawara": "06:33",
        "Shin-Yokohama": "06:49",
        "Shinagawa": "07:00",
        "Tokyo": "07:06"
      },
      "arrivals": {
        "Atami": "06:24",
        "Odawara": "06:32",
        "Shin-Yokohama": "06:48",
        "Shinagawa": "06:59"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129021.html"
    },
    {
      "type": "Nozomi",
      "number": 72,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "06:18",
        "Himeji": "06:38",
        "Shin-Kobe": "06:55",
        "Shin-Osaka": "07:09",
        "Kyoto": "07:24",
        "Nagoya": "07:59",
        "Shin-Yokohama": "09:18",
        "Shinagawa": "09:29",
        "Tokyo": "09:36"
      },
      "arrivals": {
        "Himeji": "06:37",
        "Shin-Kobe": "06:54",
        "Shin-Osaka": "07:07",
        "Kyoto": "07:22",
        "Nagoya": "07:58",
        "Shin-Yokohama": "09:17",
        "Shinagawa": "09:28"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089261.html"
    },
    {
      "type": "Hikari",
      "number": 630,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "06:20",
        "Toyohashi": "06:46",
        "Hamamatsu": "06:58",
        "Shizuoka": "07:20",
        "Shin-Yokohama": "07:57",
        "Shinagawa": "08:09",
        "Tokyo": "08:15"
      },
      "arrivals": {
        "Toyohashi": "06:39",
        "Hamamatsu": "06:57",
        "Shizuoka": "07:18",
        "Shin-Yokohama": "07:56",
        "Shinagawa": "08:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027181.html"
    },
    {
      "type": "Hikari",
      "number": 700,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:20",
        "Higashi-Hiroshima": "06:35",
        "Mihara": "06:46",
        "Shin-Onomichi": "06:52",
        "Fukuyama": "07:00",
        "Shin-Kurashiki": "07:11",
        "Okayama": "07:40",
        "Aioi": "08:00",
        "Himeji": "08:11",
        "Nishi-Akashi": "08:24",
        "Shin-Kobe": "08:34",
        "Shin-Osaka": "08:48",
        "Kyoto": "09:07",
        "Nagoya": "09:43",
        "Hamamatsu": "10:17",
        "Shizuoka": "10:41",
        "Atami": "11:05",
        "Shin-Yokohama": "11:25",
        "Shinagawa": "11:36",
        "Tokyo": "11:42"
      },
      "arrivals": {
        "Higashi-Hiroshima": "06:31",
        "Mihara": "06:45",
        "Shin-Onomichi": "06:51",
        "Fukuyama": "06:59",
        "Shin-Kurashiki": "07:10",
        "Okayama": "07:21",
        "Aioi": "07:55",
        "Himeji": "08:07",
        "Nishi-Akashi": "08:21",
        "Shin-Kobe": "08:33",
        "Shin-Osaka": "08:46",
        "Kyoto": "09:02",
        "Nagoya": "09:42",
        "Hamamatsu": "10:13",
        "Shizuoka": "10:37",
        "Atami": "11:04",
        "Shin-Yokohama": "11:24",
        "Shinagawa": "11:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128091.html"
    },
    {
      "type": "Kodama",
      "number": 908,
      "direction": "east",
      "originStation": "Hamamatsu",
      "destination": "Tokyo",
      "times": {
        "Hamamatsu": "06:20",
        "Kakegawa": "06:31",
        "Shizuoka": "06:45",
        "Shin-Fuji": "06:56",
        "Mishima": "07:06",
        "Atami": "07:15",
        "Odawara": "07:24",
        "Shin-Yokohama": "07:41",
        "Shinagawa": "07:53",
        "Tokyo": "08:00"
      },
      "arrivals": {
        "Kakegawa": "06:30",
        "Shizuoka": "06:44",
        "Shin-Fuji": "06:55",
        "Mishima": "07:05",
        "Atami": "07:14",
        "Odawara": "07:23",
        "Shin-Yokohama": "07:40",
        "Shinagawa": "07:52"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128971.html"
    },
    {
      "type": "Nozomi",
      "number": 304,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:21",
        "Kyoto": "06:35",
        "Nagoya": "07:10",
        "Shin-Yokohama": "08:31",
        "Shinagawa": "08:42",
        "Tokyo": "08:48"
      },
      "arrivals": {
        "Kyoto": "06:34",
        "Nagoya": "07:09",
        "Shin-Yokohama": "08:30",
        "Shinagawa": "08:41"
      },
      "days": "880400018000003040000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021611.html"
    },
    {
      "type": "Kodama",
      "number": 904,
      "direction": "east",
      "originStation": "Shizuoka",
      "destination": "Tokyo",
      "times": {
        "Shizuoka": "06:22",
        "Shin-Fuji": "06:35",
        "Mishima": "06:45",
        "Atami": "06:53",
        "Odawara": "07:02",
        "Shin-Yokohama": "07:19",
        "Shinagawa": "07:30",
        "Tokyo": "07:36"
      },
      "arrivals": {
        "Shin-Fuji": "06:34",
        "Mishima": "06:44",
        "Atami": "06:52",
        "Odawara": "07:01",
        "Shin-Yokohama": "07:18",
        "Shinagawa": "07:29"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129001.html"
    },
    {
      "type": "Nozomi",
      "number": 76,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:26",
        "Fukuyama": "06:50",
        "Okayama": "07:06",
        "Himeji": "07:26",
        "Shin-Kobe": "07:43",
        "Shin-Osaka": "07:57",
        "Kyoto": "08:13",
        "Nagoya": "08:49",
        "Shin-Yokohama": "10:07",
        "Shinagawa": "10:18",
        "Tokyo": "10:24"
      },
      "arrivals": {
        "Fukuyama": "06:49",
        "Okayama": "07:05",
        "Himeji": "07:26",
        "Shin-Kobe": "07:42",
        "Shin-Osaka": "07:55",
        "Kyoto": "08:11",
        "Nagoya": "08:47",
        "Shin-Yokohama": "10:06",
        "Shinagawa": "10:17"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089211.html"
    },
    {
      "type": "Nozomi",
      "number": 288,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "06:28",
        "Shin-Yokohama": "07:46",
        "Shinagawa": "07:57",
        "Tokyo": "08:03"
      },
      "arrivals": {
        "Shin-Yokohama": "07:45",
        "Shinagawa": "07:56"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128321.html"
    },
    {
      "type": "Kodama",
      "number": 800,
      "direction": "east",
      "originStation": "Gifu-Hashima",
      "destination": "Tokyo",
      "times": {
        "Gifu-Hashima": "06:30",
        "Nagoya": "06:42",
        "Mikawa-Anjo": "07:00",
        "Toyohashi": "07:15",
        "Hamamatsu": "07:30",
        "Kakegawa": "07:45",
        "Shizuoka": "08:06",
        "Shin-Fuji": "08:22",
        "Mishima": "08:36",
        "Atami": "08:44",
        "Odawara": "08:56",
        "Shin-Yokohama": "09:12",
        "Shinagawa": "09:23",
        "Tokyo": "09:30"
      },
      "arrivals": {
        "Nagoya": "06:40",
        "Mikawa-Anjo": "06:52",
        "Toyohashi": "07:12",
        "Hamamatsu": "07:27",
        "Kakegawa": "07:40",
        "Shizuoka": "07:58",
        "Shin-Fuji": "08:17",
        "Mishima": "08:31",
        "Atami": "08:43",
        "Odawara": "08:51",
        "Shin-Yokohama": "09:11",
        "Shinagawa": "09:22"
      },
      "days": "fffffffffffffffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177061.html"
    },
    {
      "type": "Kodama",
      "number": 800,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "06:42",
        "Mikawa-Anjo": "07:00",
        "Toyohashi": "07:15",
        "Hamamatsu": "07:30",
        "Kakegawa": "07:45",
        "Shizuoka": "08:06",
        "Shin-Fuji": "08:22",
        "Mishima": "08:36",
        "Atami": "08:44",
        "Odawara": "08:56",
        "Shin-Yokohama": "09:12",
        "Shinagawa": "09:23",
        "Tokyo": "09:30"
      },
      "arrivals": {
        "Mikawa-Anjo": "06:52",
        "Toyohashi": "07:12",
        "Hamamatsu": "07:27",
        "Kakegawa": "07:40",
        "Shizuoka": "07:58",
        "Shin-Fuji": "08:17",
        "Mishima": "08:31",
        "Atami": "08:43",
        "Odawara": "08:51",
        "Shin-Yokohama": "09:11",
        "Shinagawa": "09:22"
      },
      "days": "000000000000000003ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129101.html"
    },
    {
      "type": "Kodama",
      "number": 902,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "06:34",
        "Atami": "06:42",
        "Odawara": "06:50",
        "Shin-Yokohama": "07:06",
        "Shinagawa": "07:18",
        "Tokyo": "07:24"
      },
      "arrivals": {
        "Atami": "06:41",
        "Odawara": "06:49",
        "Shin-Yokohama": "07:05",
        "Shinagawa": "07:17"
      },
      "days": "f983e3cf9f3e74f973e7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129031.html"
    },
    {
      "type": "Nozomi",
      "number": 4,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "06:36",
        "Kokura": "06:52",
        "Shin-Yamaguchi": "07:11",
        "Hiroshima": "07:43",
        "Okayama": "08:20",
        "Shin-Kobe": "08:52",
        "Shin-Osaka": "09:06",
        "Kyoto": "09:21",
        "Nagoya": "09:57",
        "Shin-Yokohama": "11:15",
        "Shinagawa": "11:26",
        "Tokyo": "11:33"
      },
      "arrivals": {
        "Kokura": "06:51",
        "Shin-Yamaguchi": "07:10",
        "Hiroshima": "07:42",
        "Okayama": "08:19",
        "Shin-Kobe": "08:51",
        "Shin-Osaka": "09:04",
        "Kyoto": "09:19",
        "Nagoya": "09:55",
        "Shin-Yokohama": "11:14",
        "Shinagawa": "11:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023521.html"
    },
    {
      "type": "Nozomi",
      "number": 308,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:39",
        "Kyoto": "06:54",
        "Nagoya": "07:29",
        "Shin-Yokohama": "08:48",
        "Shinagawa": "09:00",
        "Tokyo": "09:06"
      },
      "arrivals": {
        "Kyoto": "06:52",
        "Nagoya": "07:28",
        "Shin-Yokohama": "08:47",
        "Shinagawa": "08:59"
      },
      "days": "fc07f3efcfbf7efe78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021632.html"
    },
    {
      "type": "Hikari",
      "number": 636,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:42",
        "Kyoto": "06:57",
        "Maibara": "07:18",
        "Gifu-Hashima": "07:33",
        "Nagoya": "07:44",
        "Hamamatsu": "08:17",
        "Shizuoka": "08:41",
        "Shin-Yokohama": "09:25",
        "Shinagawa": "09:36",
        "Tokyo": "09:42"
      },
      "arrivals": {
        "Kyoto": "06:55",
        "Maibara": "07:15",
        "Gifu-Hashima": "07:30",
        "Nagoya": "07:42",
        "Hamamatsu": "08:13",
        "Shizuoka": "08:37",
        "Shin-Yokohama": "09:24",
        "Shinagawa": "09:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062311.html"
    },
    {
      "type": "Kodama",
      "number": 914,
      "direction": "east",
      "originStation": "Hamamatsu",
      "destination": "Tokyo",
      "times": {
        "Hamamatsu": "06:43",
        "Kakegawa": "06:55",
        "Shizuoka": "07:10",
        "Shin-Fuji": "07:22",
        "Mishima": "07:35",
        "Atami": "07:43",
        "Odawara": "07:56",
        "Shin-Yokohama": "08:12",
        "Shinagawa": "08:23",
        "Tokyo": "08:30"
      },
      "arrivals": {
        "Kakegawa": "06:54",
        "Shizuoka": "07:08",
        "Shin-Fuji": "07:21",
        "Mishima": "07:30",
        "Atami": "07:42",
        "Odawara": "07:50",
        "Shin-Yokohama": "08:11",
        "Shinagawa": "08:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128981.html"
    },
    {
      "type": "Hikari",
      "number": 632,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "06:45",
        "Toyohashi": "07:09",
        "Hamamatsu": "07:23",
        "Shizuoka": "07:45",
        "Shin-Yokohama": "08:24",
        "Shinagawa": "08:35",
        "Tokyo": "08:42"
      },
      "arrivals": {
        "Toyohashi": "07:04",
        "Hamamatsu": "07:20",
        "Shizuoka": "07:42",
        "Shin-Yokohama": "08:23",
        "Shinagawa": "08:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027171.html"
    },
    {
      "type": "Nozomi",
      "number": 78,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:45",
        "Fukuyama": "07:08",
        "Okayama": "07:25",
        "Himeji": "07:45",
        "Shin-Kobe": "08:01",
        "Shin-Osaka": "08:15",
        "Kyoto": "08:30",
        "Nagoya": "09:06",
        "Shin-Yokohama": "10:27",
        "Shinagawa": "10:39",
        "Tokyo": "10:45"
      },
      "arrivals": {
        "Fukuyama": "07:07",
        "Okayama": "07:24",
        "Himeji": "07:44",
        "Shin-Kobe": "08:00",
        "Shin-Osaka": "08:13",
        "Kyoto": "08:29",
        "Nagoya": "09:04",
        "Shin-Yokohama": "10:26",
        "Shinagawa": "10:38"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089221.html"
    },
    {
      "type": "Nozomi",
      "number": 116,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "06:45",
        "Kokura": "07:01",
        "Tokuyama": "07:28",
        "Hiroshima": "07:51",
        "Okayama": "08:29",
        "Shin-Kobe": "09:01",
        "Shin-Osaka": "09:15",
        "Kyoto": "09:30",
        "Nagoya": "10:06",
        "Shin-Yokohama": "11:27",
        "Shinagawa": "11:39",
        "Tokyo": "11:45"
      },
      "arrivals": {
        "Kokura": "07:00",
        "Tokuyama": "07:28",
        "Hiroshima": "07:50",
        "Okayama": "08:28",
        "Shin-Kobe": "09:00",
        "Shin-Osaka": "09:13",
        "Kyoto": "09:29",
        "Nagoya": "10:04",
        "Shin-Yokohama": "11:26",
        "Shinagawa": "11:38"
      },
      "days": "06e0102400010a0400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089541.html"
    },
    {
      "type": "Nozomi",
      "number": 310,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:45",
        "Kyoto": "07:00",
        "Nagoya": "07:35",
        "Shin-Yokohama": "08:55",
        "Shinagawa": "09:06",
        "Tokyo": "09:12"
      },
      "arrivals": {
        "Kyoto": "06:58",
        "Nagoya": "07:34",
        "Shin-Yokohama": "08:54",
        "Shinagawa": "09:05"
      },
      "days": "a00603e38304007460000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021641.html"
    },
    {
      "type": "Kodama",
      "number": 918,
      "direction": "east",
      "originStation": "Hamamatsu",
      "destination": "Tokyo",
      "times": {
        "Hamamatsu": "06:55",
        "Kakegawa": "07:15",
        "Shizuoka": "07:33",
        "Shin-Fuji": "07:47",
        "Mishima": "08:00",
        "Atami": "08:08",
        "Odawara": "08:20",
        "Shin-Yokohama": "08:36",
        "Shinagawa": "08:47",
        "Tokyo": "08:54"
      },
      "arrivals": {
        "Kakegawa": "07:06",
        "Shizuoka": "07:28",
        "Shin-Fuji": "07:44",
        "Mishima": "07:55",
        "Atami": "08:07",
        "Odawara": "08:15",
        "Shin-Yokohama": "08:35",
        "Shinagawa": "08:46"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128991.html"
    },
    {
      "type": "Kodama",
      "number": 906,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "06:56",
        "Atami": "07:05",
        "Odawara": "07:13",
        "Shin-Yokohama": "07:30",
        "Shinagawa": "07:41",
        "Tokyo": "07:48"
      },
      "arrivals": {
        "Atami": "07:04",
        "Odawara": "07:12",
        "Shin-Yokohama": "07:29",
        "Shinagawa": "07:40"
      },
      "days": "f983e3cf9f3e74f973e7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129041.html"
    },
    {
      "type": "Nozomi",
      "number": 234,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:57",
        "Kyoto": "07:12",
        "Nagoya": "07:48",
        "Shin-Yokohama": "09:07",
        "Shinagawa": "09:18",
        "Tokyo": "09:24"
      },
      "arrivals": {
        "Kyoto": "07:10",
        "Nagoya": "07:46",
        "Shin-Yokohama": "09:06",
        "Shinagawa": "09:17"
      },
      "days": "fd8ffbffdfbf7fff7bf7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/033651.html"
    },
    {
      "type": "Nozomi",
      "number": 312,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:00",
        "Kyoto": "07:16",
        "Nagoya": "07:51",
        "Shin-Yokohama": "09:09",
        "Shinagawa": "09:21",
        "Tokyo": "09:27"
      },
      "arrivals": {
        "Kyoto": "07:14",
        "Nagoya": "07:50",
        "Shin-Yokohama": "09:08",
        "Shinagawa": "09:20"
      },
      "days": "0fc610000000001000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021651.html"
    },
    {
      "type": "Kodama",
      "number": 912,
      "direction": "east",
      "originStation": "Shizuoka",
      "destination": "Tokyo",
      "times": {
        "Shizuoka": "07:02",
        "Shin-Fuji": "07:13",
        "Mishima": "07:24",
        "Atami": "07:32",
        "Odawara": "07:44",
        "Shin-Yokohama": "08:00",
        "Shinagawa": "08:11",
        "Tokyo": "08:17"
      },
      "arrivals": {
        "Shin-Fuji": "07:12",
        "Mishima": "07:22",
        "Atami": "07:31",
        "Odawara": "07:39",
        "Shin-Yokohama": "07:59",
        "Shinagawa": "08:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129011.html"
    },
    {
      "type": "Nozomi",
      "number": 314,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:06",
        "Kyoto": "07:21",
        "Nagoya": "07:57",
        "Shin-Yokohama": "09:15",
        "Shinagawa": "09:26",
        "Tokyo": "09:33"
      },
      "arrivals": {
        "Kyoto": "07:19",
        "Nagoya": "07:55",
        "Shin-Yokohama": "09:14",
        "Shinagawa": "09:25"
      },
      "days": "200600008402003c00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021661.html"
    },
    {
      "type": "Kodama",
      "number": 910,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "07:15",
        "Atami": "07:23",
        "Odawara": "07:34",
        "Shin-Yokohama": "07:50",
        "Shinagawa": "08:02",
        "Tokyo": "08:08"
      },
      "arrivals": {
        "Atami": "07:22",
        "Odawara": "07:30",
        "Shin-Yokohama": "07:49",
        "Shinagawa": "08:01"
      },
      "days": "f983e3cf9f3e74f973e7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129051.html"
    },
    {
      "type": "Nozomi",
      "number": 6,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "07:15",
        "Kokura": "07:31",
        "Tokuyama": "07:59",
        "Hiroshima": "08:22",
        "Okayama": "08:58",
        "Shin-Kobe": "09:30",
        "Shin-Osaka": "09:45",
        "Kyoto": "10:01",
        "Nagoya": "10:36",
        "Shin-Yokohama": "11:57",
        "Shinagawa": "12:09",
        "Tokyo": "12:15"
      },
      "arrivals": {
        "Kokura": "07:30",
        "Tokuyama": "07:58",
        "Hiroshima": "08:21",
        "Okayama": "08:57",
        "Shin-Kobe": "09:29",
        "Shin-Osaka": "09:43",
        "Kyoto": "09:59",
        "Nagoya": "10:34",
        "Shin-Yokohama": "11:56",
        "Shinagawa": "12:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021271.html"
    },
    {
      "type": "Nozomi",
      "number": 236,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:15",
        "Kyoto": "07:30",
        "Nagoya": "08:06",
        "Shin-Yokohama": "09:27",
        "Shinagawa": "09:39",
        "Tokyo": "09:45"
      },
      "arrivals": {
        "Kyoto": "07:29",
        "Nagoya": "08:04",
        "Shin-Yokohama": "09:26",
        "Shinagawa": "09:38"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062481.html"
    },
    {
      "type": "Hikari",
      "number": 638,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:18",
        "Kyoto": "07:33",
        "Maibara": "07:57",
        "Gifu-Hashima": "08:15",
        "Nagoya": "08:31",
        "Toyohashi": "08:51",
        "Shin-Yokohama": "09:55",
        "Shinagawa": "10:06",
        "Tokyo": "10:12"
      },
      "arrivals": {
        "Kyoto": "07:31",
        "Maibara": "07:52",
        "Gifu-Hashima": "08:09",
        "Nagoya": "08:25",
        "Toyohashi": "08:50",
        "Shin-Yokohama": "09:54",
        "Shinagawa": "10:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027161.html"
    },
    {
      "type": "Nozomi",
      "number": 80,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "07:18",
        "Fukuyama": "07:41",
        "Okayama": "07:58",
        "Shin-Kobe": "08:30",
        "Shin-Osaka": "08:45",
        "Kyoto": "09:01",
        "Nagoya": "09:36",
        "Shin-Yokohama": "10:58",
        "Shinagawa": "11:09",
        "Tokyo": "11:15"
      },
      "arrivals": {
        "Fukuyama": "07:40",
        "Okayama": "07:57",
        "Shin-Kobe": "08:29",
        "Shin-Osaka": "08:43",
        "Kyoto": "08:59",
        "Nagoya": "09:34",
        "Shin-Yokohama": "10:57",
        "Shinagawa": "11:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089231.html"
    },
    {
      "type": "Nozomi",
      "number": 316,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:21",
        "Kyoto": "07:36",
        "Nagoya": "08:12",
        "Shin-Yokohama": "09:33",
        "Shinagawa": "09:44",
        "Tokyo": "09:51"
      },
      "arrivals": {
        "Kyoto": "07:35",
        "Nagoya": "08:10",
        "Shin-Yokohama": "09:32",
        "Shinagawa": "09:43"
      },
      "days": "ffe613efdf0f5afc78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021671.html"
    },
    {
      "type": "Nozomi",
      "number": 82,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "07:30",
        "Okayama": "08:07",
        "Himeji": "08:26",
        "Shin-Kobe": "08:43",
        "Shin-Osaka": "08:57",
        "Kyoto": "09:13",
        "Nagoya": "09:49",
        "Shin-Yokohama": "11:07",
        "Shinagawa": "11:18",
        "Tokyo": "11:24"
      },
      "arrivals": {
        "Okayama": "08:06",
        "Himeji": "08:26",
        "Shin-Kobe": "08:42",
        "Shin-Osaka": "08:55",
        "Kyoto": "09:11",
        "Nagoya": "09:47",
        "Shin-Yokohama": "11:06",
        "Shinagawa": "11:17"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089241.html"
    },
    {
      "type": "Hikari",
      "number": 640,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:36",
        "Kyoto": "07:51",
        "Maibara": "08:12",
        "Gifu-Hashima": "08:32",
        "Nagoya": "08:43",
        "Hamamatsu": "09:17",
        "Shizuoka": "09:41",
        "Mishima": "09:58",
        "Shin-Yokohama": "10:25",
        "Shinagawa": "10:36",
        "Tokyo": "10:42"
      },
      "arrivals": {
        "Kyoto": "07:49",
        "Maibara": "08:09",
        "Gifu-Hashima": "08:25",
        "Nagoya": "08:42",
        "Hamamatsu": "09:13",
        "Shizuoka": "09:37",
        "Mishima": "09:57",
        "Shin-Yokohama": "10:24",
        "Shinagawa": "10:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062331.html"
    },
    {
      "type": "Nozomi",
      "number": 8,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "07:36",
        "Kokura": "07:52",
        "Shin-Yamaguchi": "08:11",
        "Hiroshima": "08:43",
        "Okayama": "09:20",
        "Shin-Kobe": "09:52",
        "Shin-Osaka": "10:06",
        "Kyoto": "10:21",
        "Nagoya": "10:57",
        "Shin-Yokohama": "12:15",
        "Shinagawa": "12:26",
        "Tokyo": "12:33"
      },
      "arrivals": {
        "Kokura": "07:51",
        "Shin-Yamaguchi": "08:10",
        "Hiroshima": "08:42",
        "Okayama": "09:19",
        "Shin-Kobe": "09:51",
        "Shin-Osaka": "10:04",
        "Kyoto": "10:19",
        "Nagoya": "10:55",
        "Shin-Yokohama": "12:14",
        "Shinagawa": "12:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019001.html"
    },
    {
      "type": "Kodama",
      "number": 802,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "07:38",
        "Mikawa-Anjo": "07:53",
        "Toyohashi": "08:10",
        "Hamamatsu": "08:26",
        "Kakegawa": "08:38",
        "Shizuoka": "08:57",
        "Shin-Fuji": "09:10",
        "Mishima": "09:24",
        "Atami": "09:32",
        "Odawara": "09:44",
        "Shin-Yokohama": "10:00",
        "Shinagawa": "10:12",
        "Tokyo": "10:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "07:48",
        "Toyohashi": "08:05",
        "Hamamatsu": "08:21",
        "Kakegawa": "08:37",
        "Shizuoka": "08:52",
        "Shin-Fuji": "09:07",
        "Mishima": "09:19",
        "Atami": "09:31",
        "Odawara": "09:39",
        "Shin-Yokohama": "09:59",
        "Shinagawa": "10:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128821.html"
    },
    {
      "type": "Nozomi",
      "number": 238,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:39",
        "Kyoto": "07:54",
        "Nagoya": "08:29",
        "Shin-Yokohama": "09:48",
        "Shinagawa": "09:59",
        "Tokyo": "10:06"
      },
      "arrivals": {
        "Kyoto": "07:52",
        "Nagoya": "08:28",
        "Shin-Yokohama": "09:47",
        "Shinagawa": "09:58"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/095/097811.html"
    },
    {
      "type": "Kodama",
      "number": 916,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "07:45",
        "Atami": "07:53",
        "Odawara": "08:03",
        "Shin-Yokohama": "08:18",
        "Shinagawa": "08:30",
        "Tokyo": "08:36"
      },
      "arrivals": {
        "Atami": "07:52",
        "Odawara": "08:00",
        "Shin-Yokohama": "08:17",
        "Shinagawa": "08:29"
      },
      "days": "f983e3cf9f3e74f973e7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129061.html"
    },
    {
      "type": "Nozomi",
      "number": 118,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "07:45",
        "Kokura": "08:01",
        "Shin-Yamaguchi": "08:21",
        "Hiroshima": "08:53",
        "Okayama": "09:29",
        "Shin-Kobe": "10:01",
        "Shin-Osaka": "10:15",
        "Kyoto": "10:30",
        "Nagoya": "11:06",
        "Shin-Yokohama": "12:27",
        "Shinagawa": "12:39",
        "Tokyo": "12:45"
      },
      "arrivals": {
        "Kokura": "08:00",
        "Shin-Yamaguchi": "08:20",
        "Hiroshima": "08:52",
        "Okayama": "09:28",
        "Shin-Kobe": "10:00",
        "Shin-Osaka": "10:13",
        "Kyoto": "10:29",
        "Nagoya": "11:04",
        "Shin-Yokohama": "12:26",
        "Shinagawa": "12:38"
      },
      "days": "0fe6102040800a0608000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176981.html"
    },
    {
      "type": "Nozomi",
      "number": 118,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "08:53",
        "Okayama": "09:29",
        "Shin-Kobe": "10:01",
        "Shin-Osaka": "10:15",
        "Kyoto": "10:30",
        "Nagoya": "11:06",
        "Shin-Yokohama": "12:27",
        "Shinagawa": "12:39",
        "Tokyo": "12:45"
      },
      "arrivals": {
        "Okayama": "09:28",
        "Shin-Kobe": "10:00",
        "Shin-Osaka": "10:13",
        "Kyoto": "10:29",
        "Nagoya": "11:04",
        "Shin-Yokohama": "12:26",
        "Shinagawa": "12:38"
      },
      "days": "000000000800000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177141.html"
    },
    {
      "type": "Nozomi",
      "number": 240,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:45",
        "Kyoto": "08:01",
        "Nagoya": "08:36",
        "Shin-Yokohama": "09:57",
        "Shinagawa": "10:09",
        "Tokyo": "10:15"
      },
      "arrivals": {
        "Kyoto": "07:59",
        "Nagoya": "08:34",
        "Shin-Yokohama": "09:56",
        "Shinagawa": "10:08"
      },
      "days": "f90febefdfff7ffbfff7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026411.html"
    },
    {
      "type": "Nozomi",
      "number": 322,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:51",
        "Kyoto": "08:06",
        "Nagoya": "08:41",
        "Shin-Yokohama": "10:03",
        "Shinagawa": "10:14",
        "Tokyo": "10:21"
      },
      "arrivals": {
        "Kyoto": "08:04",
        "Nagoya": "08:39",
        "Shin-Yokohama": "10:02",
        "Shinagawa": "10:13"
      },
      "days": "a6ee11e7c78f1a7c78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021701.html"
    },
    {
      "type": "Kodama",
      "number": 808,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:54",
        "Kyoto": "08:10",
        "Maibara": "08:33",
        "Gifu-Hashima": "08:51",
        "Nagoya": "09:08",
        "Mikawa-Anjo": "09:24",
        "Toyohashi": "09:41",
        "Hamamatsu": "09:58",
        "Kakegawa": "10:10",
        "Shizuoka": "10:25",
        "Shin-Fuji": "10:41",
        "Mishima": "10:54",
        "Atami": "11:02",
        "Odawara": "11:14",
        "Shin-Yokohama": "11:30",
        "Shinagawa": "11:41",
        "Tokyo": "11:48"
      },
      "arrivals": {
        "Kyoto": "08:09",
        "Maibara": "08:29",
        "Gifu-Hashima": "08:46",
        "Nagoya": "09:02",
        "Mikawa-Anjo": "09:19",
        "Toyohashi": "09:36",
        "Hamamatsu": "09:53",
        "Kakegawa": "10:08",
        "Shizuoka": "10:23",
        "Shin-Fuji": "10:36",
        "Mishima": "10:49",
        "Atami": "11:01",
        "Odawara": "11:09",
        "Shin-Yokohama": "11:29",
        "Shinagawa": "11:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128701.html"
    },
    {
      "type": "Nozomi",
      "number": 84,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "07:57",
        "Okayama": "08:33",
        "Himeji": "08:53",
        "Shin-Kobe": "09:10",
        "Shin-Osaka": "09:24",
        "Kyoto": "09:39",
        "Nagoya": "10:14",
        "Shin-Yokohama": "11:35",
        "Shinagawa": "11:47",
        "Tokyo": "11:54"
      },
      "arrivals": {
        "Okayama": "08:32",
        "Himeji": "08:52",
        "Shin-Kobe": "09:09",
        "Shin-Osaka": "09:22",
        "Kyoto": "09:38",
        "Nagoya": "10:13",
        "Shin-Yokohama": "11:34",
        "Shinagawa": "11:46"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110731.html"
    },
    {
      "type": "Nozomi",
      "number": 10,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "08:00",
        "Kokura": "08:16",
        "Tokuyama": "08:44",
        "Hiroshima": "09:07",
        "Okayama": "09:43",
        "Shin-Kobe": "10:16",
        "Shin-Osaka": "10:30",
        "Kyoto": "10:45",
        "Nagoya": "11:20",
        "Shin-Yokohama": "12:38",
        "Shinagawa": "12:50",
        "Tokyo": "12:57"
      },
      "arrivals": {
        "Kokura": "08:15",
        "Tokuyama": "08:43",
        "Hiroshima": "09:06",
        "Okayama": "09:42",
        "Shin-Kobe": "10:15",
        "Shin-Osaka": "10:28",
        "Kyoto": "10:43",
        "Nagoya": "11:19",
        "Shin-Yokohama": "12:37",
        "Shinagawa": "12:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/000/000601.html"
    },
    {
      "type": "Nozomi",
      "number": 86,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "08:06",
        "Fukuyama": "08:29",
        "Okayama": "08:46",
        "Shin-Kobe": "09:19",
        "Shin-Osaka": "09:33",
        "Kyoto": "09:48",
        "Nagoya": "10:23",
        "Shin-Yokohama": "11:46",
        "Shinagawa": "11:57",
        "Tokyo": "12:03"
      },
      "arrivals": {
        "Fukuyama": "08:28",
        "Okayama": "08:45",
        "Shin-Kobe": "09:18",
        "Shin-Osaka": "09:31",
        "Kyoto": "09:46",
        "Nagoya": "10:22",
        "Shin-Yokohama": "11:45",
        "Shinagawa": "11:56"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089191.html"
    },
    {
      "type": "Nozomi",
      "number": 122,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "08:06",
        "Kokura": "08:23",
        "Hiroshima": "09:12",
        "Fukuyama": "09:35",
        "Okayama": "09:52",
        "Shin-Kobe": "10:24",
        "Shin-Osaka": "10:39",
        "Kyoto": "10:54",
        "Nagoya": "11:29",
        "Shin-Yokohama": "12:48",
        "Shinagawa": "12:59",
        "Tokyo": "13:06"
      },
      "arrivals": {
        "Kokura": "08:22",
        "Hiroshima": "09:11",
        "Fukuyama": "09:34",
        "Okayama": "09:51",
        "Shin-Kobe": "10:23",
        "Shin-Osaka": "10:37",
        "Kyoto": "10:53",
        "Nagoya": "11:28",
        "Shin-Yokohama": "12:47",
        "Shinagawa": "12:58"
      },
      "days": "0fe110800201080408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176991.html"
    },
    {
      "type": "Nozomi",
      "number": 242,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:06",
        "Kyoto": "08:21",
        "Nagoya": "08:57",
        "Shin-Yokohama": "10:15",
        "Shinagawa": "10:26",
        "Tokyo": "10:33"
      },
      "arrivals": {
        "Kyoto": "08:19",
        "Nagoya": "08:55",
        "Shin-Yokohama": "10:14",
        "Shinagawa": "10:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026401.html"
    },
    {
      "type": "Kodama",
      "number": 804,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "08:08",
        "Mikawa-Anjo": "08:24",
        "Toyohashi": "08:41",
        "Hamamatsu": "08:55",
        "Kakegawa": "09:10",
        "Shizuoka": "09:25",
        "Shin-Fuji": "09:41",
        "Mishima": "09:54",
        "Atami": "10:02",
        "Odawara": "10:14",
        "Shin-Yokohama": "10:30",
        "Shinagawa": "10:41",
        "Tokyo": "10:48"
      },
      "arrivals": {
        "Mikawa-Anjo": "08:19",
        "Toyohashi": "08:36",
        "Hamamatsu": "08:53",
        "Kakegawa": "09:06",
        "Shizuoka": "09:23",
        "Shin-Fuji": "09:36",
        "Mishima": "09:49",
        "Atami": "10:01",
        "Odawara": "10:09",
        "Shin-Yokohama": "10:29",
        "Shinagawa": "10:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128831.html"
    },
    {
      "type": "Kodama",
      "number": 920,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "08:09",
        "Atami": "08:17",
        "Odawara": "08:29",
        "Shin-Yokohama": "08:45",
        "Shinagawa": "08:56",
        "Tokyo": "09:03"
      },
      "arrivals": {
        "Atami": "08:16",
        "Odawara": "08:24",
        "Shin-Yokohama": "08:44",
        "Shinagawa": "08:55"
      },
      "days": "f983e3cf9f3e74f973e7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129071.html"
    },
    {
      "type": "Nozomi",
      "number": 326,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:09",
        "Kyoto": "08:24",
        "Nagoya": "08:59",
        "Shin-Yokohama": "10:17",
        "Shinagawa": "10:29",
        "Tokyo": "10:36"
      },
      "arrivals": {
        "Kyoto": "08:22",
        "Nagoya": "08:58",
        "Shin-Yokohama": "10:16",
        "Shinagawa": "10:28"
      },
      "days": "306e1021c0810a3c08000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027691.html"
    },
    {
      "type": "Nozomi",
      "number": 12,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "08:15",
        "Kokura": "08:31",
        "Hiroshima": "09:18",
        "Fukuyama": "09:41",
        "Okayama": "09:58",
        "Shin-Kobe": "10:30",
        "Shin-Osaka": "10:45",
        "Kyoto": "11:01",
        "Nagoya": "11:36",
        "Shin-Yokohama": "12:58",
        "Shinagawa": "13:09",
        "Tokyo": "13:15"
      },
      "arrivals": {
        "Kokura": "08:30",
        "Hiroshima": "09:17",
        "Fukuyama": "09:41",
        "Okayama": "09:57",
        "Shin-Kobe": "10:29",
        "Shin-Osaka": "10:43",
        "Kyoto": "10:59",
        "Nagoya": "11:34",
        "Shin-Yokohama": "12:57",
        "Shinagawa": "13:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/000/002201.html"
    },
    {
      "type": "Hikari",
      "number": 642,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:19",
        "Kyoto": "08:33",
        "Maibara": "08:57",
        "Gifu-Hashima": "09:15",
        "Nagoya": "09:31",
        "Odawara": "10:39",
        "Shin-Yokohama": "10:54",
        "Shinagawa": "11:06",
        "Tokyo": "11:12"
      },
      "arrivals": {
        "Kyoto": "08:32",
        "Maibara": "08:52",
        "Gifu-Hashima": "09:09",
        "Nagoya": "09:25",
        "Odawara": "10:38",
        "Shin-Yokohama": "10:53",
        "Shinagawa": "11:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027151.html"
    },
    {
      "type": "Nozomi",
      "number": 328,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:22",
        "Kyoto": "08:36",
        "Nagoya": "09:12",
        "Shin-Yokohama": "10:33",
        "Shinagawa": "10:44",
        "Tokyo": "10:51"
      },
      "arrivals": {
        "Kyoto": "08:35",
        "Nagoya": "09:10",
        "Shin-Yokohama": "10:32",
        "Shinagawa": "10:43"
      },
      "days": "f80e63efdf8f5b7a78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027681.html"
    },
    {
      "type": "Nozomi",
      "number": 330,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:24",
        "Kyoto": "08:39",
        "Nagoya": "09:14",
        "Shin-Yokohama": "10:35",
        "Shinagawa": "10:47",
        "Tokyo": "10:54"
      },
      "arrivals": {
        "Kyoto": "08:38",
        "Nagoya": "09:13",
        "Shin-Yokohama": "10:34",
        "Shinagawa": "10:46"
      },
      "days": "048e00000001000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027671.html"
    },
    {
      "type": "Nozomi",
      "number": 332,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:33",
        "Kyoto": "08:48",
        "Nagoya": "09:23",
        "Shin-Yokohama": "10:46",
        "Shinagawa": "10:57",
        "Tokyo": "11:03"
      },
      "arrivals": {
        "Kyoto": "08:46",
        "Nagoya": "09:22",
        "Shin-Yokohama": "10:45",
        "Shinagawa": "10:56"
      },
      "days": "080e00000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027661.html"
    },
    {
      "type": "Nozomi",
      "number": 14,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "08:36",
        "Kokura": "08:52",
        "Shin-Yamaguchi": "09:11",
        "Hiroshima": "09:43",
        "Okayama": "10:20",
        "Shin-Kobe": "10:52",
        "Shin-Osaka": "11:06",
        "Kyoto": "11:21",
        "Nagoya": "11:57",
        "Shin-Yokohama": "13:15",
        "Shinagawa": "13:26",
        "Tokyo": "13:33"
      },
      "arrivals": {
        "Kokura": "08:51",
        "Shin-Yamaguchi": "09:10",
        "Hiroshima": "09:42",
        "Okayama": "10:19",
        "Shin-Kobe": "10:51",
        "Shin-Osaka": "11:04",
        "Kyoto": "11:19",
        "Nagoya": "11:55",
        "Shin-Yokohama": "13:14",
        "Shinagawa": "13:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/000/004011.html"
    },
    {
      "type": "Kodama",
      "number": 806,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "08:38",
        "Mikawa-Anjo": "08:52",
        "Toyohashi": "09:09",
        "Hamamatsu": "09:25",
        "Kakegawa": "09:38",
        "Shizuoka": "09:57",
        "Shin-Fuji": "10:13",
        "Mishima": "10:27",
        "Atami": "10:35",
        "Odawara": "10:45",
        "Shin-Yokohama": "11:00",
        "Shinagawa": "11:12",
        "Tokyo": "11:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "08:48",
        "Toyohashi": "09:04",
        "Hamamatsu": "09:21",
        "Kakegawa": "09:37",
        "Shizuoka": "09:52",
        "Shin-Fuji": "10:07",
        "Mishima": "10:22",
        "Atami": "10:34",
        "Odawara": "10:42",
        "Shin-Yokohama": "10:59",
        "Shinagawa": "11:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128841.html"
    },
    {
      "type": "Nozomi",
      "number": 244,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:39",
        "Kyoto": "08:54",
        "Nagoya": "09:29",
        "Shin-Yokohama": "10:48",
        "Shinagawa": "10:59",
        "Tokyo": "11:06"
      },
      "arrivals": {
        "Kyoto": "08:53",
        "Nagoya": "09:28",
        "Shin-Yokohama": "10:47",
        "Shinagawa": "10:58"
      },
      "days": "ffeffbffdfff7ffefc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128281.html"
    },
    {
      "type": "Hikari",
      "number": 702,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "08:42",
        "Aioi": "09:00",
        "Himeji": "09:11",
        "Nishi-Akashi": "09:24",
        "Shin-Kobe": "09:34",
        "Shin-Osaka": "09:48",
        "Kyoto": "10:07",
        "Nagoya": "10:43",
        "Hamamatsu": "11:17",
        "Shizuoka": "11:41",
        "Mishima": "11:58",
        "Shin-Yokohama": "12:25",
        "Shinagawa": "12:36",
        "Tokyo": "12:42"
      },
      "arrivals": {
        "Aioi": "08:57",
        "Himeji": "09:08",
        "Nishi-Akashi": "09:21",
        "Shin-Kobe": "09:33",
        "Shin-Osaka": "09:46",
        "Kyoto": "10:02",
        "Nagoya": "10:42",
        "Hamamatsu": "11:13",
        "Shizuoka": "11:37",
        "Mishima": "11:57",
        "Shin-Yokohama": "12:24",
        "Shinagawa": "12:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128101.html"
    },
    {
      "type": "Nozomi",
      "number": 334,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:51",
        "Kyoto": "09:06",
        "Nagoya": "09:41",
        "Shin-Yokohama": "11:03",
        "Shinagawa": "11:14",
        "Tokyo": "11:21"
      },
      "arrivals": {
        "Kyoto": "09:04",
        "Nagoya": "09:39",
        "Shin-Yokohama": "11:02",
        "Shinagawa": "11:13"
      },
      "days": "a4ee10e3cb8f1afc78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027641.html"
    },
    {
      "type": "Kodama",
      "number": 812,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:54",
        "Kyoto": "09:10",
        "Maibara": "09:33",
        "Gifu-Hashima": "09:51",
        "Nagoya": "10:08",
        "Mikawa-Anjo": "10:24",
        "Toyohashi": "10:41",
        "Hamamatsu": "10:55",
        "Kakegawa": "11:10",
        "Shizuoka": "11:25",
        "Shin-Fuji": "11:41",
        "Mishima": "11:54",
        "Atami": "12:02",
        "Odawara": "12:14",
        "Shin-Yokohama": "12:30",
        "Shinagawa": "12:41",
        "Tokyo": "12:48"
      },
      "arrivals": {
        "Kyoto": "09:09",
        "Maibara": "09:29",
        "Gifu-Hashima": "09:46",
        "Nagoya": "10:02",
        "Mikawa-Anjo": "10:19",
        "Toyohashi": "10:36",
        "Hamamatsu": "10:53",
        "Kakegawa": "11:06",
        "Shizuoka": "11:23",
        "Shin-Fuji": "11:36",
        "Mishima": "11:49",
        "Atami": "12:01",
        "Odawara": "12:09",
        "Shin-Yokohama": "12:29",
        "Shinagawa": "12:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128801.html"
    },
    {
      "type": "Kodama",
      "number": 922,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "08:54",
        "Atami": "09:02",
        "Odawara": "09:14",
        "Shin-Yokohama": "09:30",
        "Shinagawa": "09:41",
        "Tokyo": "09:48"
      },
      "arrivals": {
        "Atami": "09:01",
        "Odawara": "09:09",
        "Shin-Yokohama": "09:29",
        "Shinagawa": "09:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/129081.html"
    },
    {
      "type": "Nozomi",
      "number": 128,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "09:00",
        "Kokura": "09:16",
        "Tokuyama": "09:44",
        "Hiroshima": "10:08",
        "Okayama": "10:46",
        "Shin-Kobe": "11:19",
        "Shin-Osaka": "11:33",
        "Kyoto": "11:48",
        "Nagoya": "12:23",
        "Shin-Yokohama": "13:46",
        "Shinagawa": "13:57",
        "Tokyo": "14:03"
      },
      "arrivals": {
        "Kokura": "09:15",
        "Tokuyama": "09:43",
        "Hiroshima": "10:07",
        "Okayama": "10:45",
        "Shin-Kobe": "11:18",
        "Shin-Osaka": "11:31",
        "Kyoto": "11:46",
        "Nagoya": "12:22",
        "Shin-Yokohama": "13:45",
        "Shinagawa": "13:56"
      },
      "days": "0fee102000800a0c88000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089551.html"
    },
    {
      "type": "Nozomi",
      "number": 336,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:00",
        "Kyoto": "09:16",
        "Nagoya": "09:51",
        "Shin-Yokohama": "11:09",
        "Shinagawa": "11:21",
        "Tokyo": "11:27"
      },
      "arrivals": {
        "Kyoto": "09:14",
        "Nagoya": "09:50",
        "Shin-Yokohama": "11:08",
        "Shinagawa": "11:20"
      },
      "days": "17ee102000010a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027631.html"
    },
    {
      "type": "Nozomi",
      "number": 88,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "09:06",
        "Himeji": "09:26",
        "Shin-Kobe": "09:43",
        "Shin-Osaka": "09:57",
        "Kyoto": "10:13",
        "Nagoya": "10:49",
        "Shin-Yokohama": "12:07",
        "Shinagawa": "12:18",
        "Tokyo": "12:24"
      },
      "arrivals": {
        "Himeji": "09:25",
        "Shin-Kobe": "09:42",
        "Shin-Osaka": "09:55",
        "Kyoto": "10:11",
        "Nagoya": "10:47",
        "Shin-Yokohama": "12:06",
        "Shinagawa": "12:17"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089271.html"
    },
    {
      "type": "Nozomi",
      "number": 130,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "09:06",
        "Kokura": "09:23",
        "Hiroshima": "10:12",
        "Fukuyama": "10:35",
        "Okayama": "10:52",
        "Shin-Kobe": "11:24",
        "Shin-Osaka": "11:39",
        "Kyoto": "11:54",
        "Nagoya": "12:29",
        "Shin-Yokohama": "13:48",
        "Shinagawa": "13:59",
        "Tokyo": "14:06"
      },
      "arrivals": {
        "Kokura": "09:22",
        "Hiroshima": "10:11",
        "Fukuyama": "10:34",
        "Okayama": "10:51",
        "Shin-Kobe": "11:23",
        "Shin-Osaka": "11:37",
        "Kyoto": "11:53",
        "Nagoya": "12:28",
        "Shin-Yokohama": "13:47",
        "Shinagawa": "13:58"
      },
      "days": "040910000004080000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089561.html"
    },
    {
      "type": "Nozomi",
      "number": 338,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:09",
        "Kyoto": "09:24",
        "Nagoya": "09:59",
        "Shin-Yokohama": "11:17",
        "Shinagawa": "11:29",
        "Tokyo": "11:36"
      },
      "arrivals": {
        "Kyoto": "09:22",
        "Nagoya": "09:58",
        "Shin-Yokohama": "11:16",
        "Shinagawa": "11:28"
      },
      "days": "06ee102441811a3c08000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027621.html"
    },
    {
      "type": "Nozomi",
      "number": 16,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "09:15",
        "Kokura": "09:31",
        "Hiroshima": "10:18",
        "Fukuyama": "10:41",
        "Okayama": "10:58",
        "Shin-Kobe": "11:30",
        "Shin-Osaka": "11:45",
        "Kyoto": "12:01",
        "Nagoya": "12:36",
        "Shin-Yokohama": "13:57",
        "Shinagawa": "14:09",
        "Tokyo": "14:15"
      },
      "arrivals": {
        "Kokura": "09:30",
        "Hiroshima": "10:17",
        "Fukuyama": "10:41",
        "Okayama": "10:57",
        "Shin-Kobe": "11:29",
        "Shin-Osaka": "11:43",
        "Kyoto": "11:59",
        "Nagoya": "12:34",
        "Shin-Yokohama": "13:56",
        "Shinagawa": "14:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021301.html"
    },
    {
      "type": "Nozomi",
      "number": 246,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:15",
        "Kyoto": "09:30",
        "Nagoya": "10:06",
        "Shin-Yokohama": "11:27",
        "Shinagawa": "11:39",
        "Tokyo": "11:45"
      },
      "arrivals": {
        "Kyoto": "09:29",
        "Nagoya": "10:04",
        "Shin-Yokohama": "11:26",
        "Shinagawa": "11:38"
      },
      "days": "f91fefdbfffef5fbffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026391.html"
    },
    {
      "type": "Hikari",
      "number": 644,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:18",
        "Kyoto": "09:33",
        "Maibara": "09:57",
        "Gifu-Hashima": "10:15",
        "Nagoya": "10:31",
        "Toyohashi": "10:51",
        "Shin-Yokohama": "11:55",
        "Shinagawa": "12:06",
        "Tokyo": "12:12"
      },
      "arrivals": {
        "Kyoto": "09:31",
        "Maibara": "09:52",
        "Gifu-Hashima": "10:09",
        "Nagoya": "10:25",
        "Toyohashi": "10:50",
        "Shin-Yokohama": "11:54",
        "Shinagawa": "12:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062391.html"
    },
    {
      "type": "Nozomi",
      "number": 340,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:21",
        "Kyoto": "09:36",
        "Nagoya": "10:12",
        "Shin-Yokohama": "11:33",
        "Shinagawa": "11:44",
        "Tokyo": "11:51"
      },
      "arrivals": {
        "Kyoto": "09:35",
        "Nagoya": "10:10",
        "Shin-Yokohama": "11:32",
        "Shinagawa": "11:43"
      },
      "days": "fc0e73ebcf9f5ffe78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027612.html"
    },
    {
      "type": "Nozomi",
      "number": 132,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "09:27",
        "Kokura": "09:43",
        "Hiroshima": "10:29",
        "Okayama": "11:05",
        "Himeji": "11:26",
        "Shin-Kobe": "11:42",
        "Shin-Osaka": "11:57",
        "Kyoto": "12:13",
        "Nagoya": "12:49",
        "Shin-Yokohama": "14:07",
        "Shinagawa": "14:18",
        "Tokyo": "14:24"
      },
      "arrivals": {
        "Kokura": "09:42",
        "Hiroshima": "10:28",
        "Okayama": "11:04",
        "Himeji": "11:25",
        "Shin-Kobe": "11:41",
        "Shin-Osaka": "11:55",
        "Kyoto": "12:11",
        "Nagoya": "12:47",
        "Shin-Yokohama": "14:06",
        "Shinagawa": "14:17"
      },
      "days": "0fe910206080080600000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075852.html"
    },
    {
      "type": "Nozomi",
      "number": 132,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "10:29",
        "Okayama": "11:05",
        "Himeji": "11:26",
        "Shin-Kobe": "11:42",
        "Shin-Osaka": "11:57",
        "Kyoto": "12:13",
        "Nagoya": "12:49",
        "Shin-Yokohama": "14:07",
        "Shinagawa": "14:18",
        "Tokyo": "14:24"
      },
      "arrivals": {
        "Okayama": "11:04",
        "Himeji": "11:25",
        "Shin-Kobe": "11:41",
        "Shin-Osaka": "11:55",
        "Kyoto": "12:11",
        "Nagoya": "12:47",
        "Shin-Yokohama": "14:06",
        "Shinagawa": "14:17"
      },
      "days": "000600800000000008000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176931.html"
    },
    {
      "type": "Nozomi",
      "number": 124,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "09:29",
        "Okayama": "10:05",
        "Himeji": "10:26",
        "Shin-Kobe": "10:42",
        "Shin-Osaka": "10:57",
        "Kyoto": "11:13",
        "Nagoya": "11:49",
        "Shin-Yokohama": "13:07",
        "Shinagawa": "13:18",
        "Tokyo": "13:24"
      },
      "arrivals": {
        "Okayama": "10:04",
        "Himeji": "10:25",
        "Shin-Kobe": "10:41",
        "Shin-Osaka": "10:55",
        "Kyoto": "11:11",
        "Nagoya": "11:47",
        "Shin-Yokohama": "13:06",
        "Shinagawa": "13:17"
      },
      "days": "0fef122440800a0608000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176921.html"
    },
    {
      "type": "Hikari",
      "number": 704,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "09:36",
        "Aioi": "10:00",
        "Himeji": "10:11",
        "Nishi-Akashi": "10:24",
        "Shin-Kobe": "10:34",
        "Shin-Osaka": "10:48",
        "Kyoto": "11:07",
        "Nagoya": "11:43",
        "Hamamatsu": "12:17",
        "Shizuoka": "12:41",
        "Atami": "13:05",
        "Shin-Yokohama": "13:25",
        "Shinagawa": "13:36",
        "Tokyo": "13:42"
      },
      "arrivals": {
        "Aioi": "09:51",
        "Himeji": "10:08",
        "Nishi-Akashi": "10:21",
        "Shin-Kobe": "10:33",
        "Shin-Osaka": "10:46",
        "Kyoto": "11:02",
        "Nagoya": "11:42",
        "Hamamatsu": "12:13",
        "Shizuoka": "12:37",
        "Atami": "13:04",
        "Shin-Yokohama": "13:24",
        "Shinagawa": "13:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128111.html"
    },
    {
      "type": "Nozomi",
      "number": 18,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "09:36",
        "Kokura": "09:52",
        "Shin-Yamaguchi": "10:11",
        "Hiroshima": "10:43",
        "Okayama": "11:20",
        "Shin-Kobe": "11:52",
        "Shin-Osaka": "12:06",
        "Kyoto": "12:21",
        "Nagoya": "12:57",
        "Shin-Yokohama": "14:15",
        "Shinagawa": "14:26",
        "Tokyo": "14:33"
      },
      "arrivals": {
        "Kokura": "09:51",
        "Shin-Yamaguchi": "10:10",
        "Hiroshima": "10:42",
        "Okayama": "11:19",
        "Shin-Kobe": "11:51",
        "Shin-Osaka": "12:04",
        "Kyoto": "12:19",
        "Nagoya": "12:55",
        "Shin-Yokohama": "14:14",
        "Shinagawa": "14:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/007681.html"
    },
    {
      "type": "Kodama",
      "number": 810,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "09:38",
        "Mikawa-Anjo": "09:52",
        "Toyohashi": "10:09",
        "Hamamatsu": "10:25",
        "Kakegawa": "10:38",
        "Shizuoka": "10:57",
        "Shin-Fuji": "11:10",
        "Mishima": "11:24",
        "Atami": "11:32",
        "Odawara": "11:44",
        "Shin-Yokohama": "12:00",
        "Shinagawa": "12:12",
        "Tokyo": "12:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "09:48",
        "Toyohashi": "10:04",
        "Hamamatsu": "10:21",
        "Kakegawa": "10:37",
        "Shizuoka": "10:52",
        "Shin-Fuji": "11:07",
        "Mishima": "11:19",
        "Atami": "11:31",
        "Odawara": "11:39",
        "Shin-Yokohama": "11:59",
        "Shinagawa": "12:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128851.html"
    },
    {
      "type": "Nozomi",
      "number": 344,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:39",
        "Kyoto": "09:54",
        "Nagoya": "10:29",
        "Shin-Yokohama": "11:48",
        "Shinagawa": "11:59",
        "Tokyo": "12:06"
      },
      "arrivals": {
        "Kyoto": "09:53",
        "Nagoya": "10:28",
        "Shin-Yokohama": "11:47",
        "Shinagawa": "11:58"
      },
      "days": "04ee002040010a0c08000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027581.html"
    },
    {
      "type": "Nozomi",
      "number": 346,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:51",
        "Kyoto": "10:06",
        "Nagoya": "10:41",
        "Shin-Yokohama": "12:03",
        "Shinagawa": "12:14",
        "Tokyo": "12:21"
      },
      "arrivals": {
        "Kyoto": "10:04",
        "Nagoya": "10:39",
        "Shin-Yokohama": "12:02",
        "Shinagawa": "12:13"
      },
      "days": "8eef1060c1831bbc58000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027571.html"
    },
    {
      "type": "Kodama",
      "number": 816,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:54",
        "Kyoto": "10:10",
        "Maibara": "10:33",
        "Gifu-Hashima": "10:51",
        "Nagoya": "11:08",
        "Mikawa-Anjo": "11:24",
        "Toyohashi": "11:41",
        "Hamamatsu": "11:58",
        "Kakegawa": "12:10",
        "Shizuoka": "12:25",
        "Shin-Fuji": "12:41",
        "Mishima": "12:54",
        "Atami": "13:02",
        "Odawara": "13:14",
        "Shin-Yokohama": "13:30",
        "Shinagawa": "13:41",
        "Tokyo": "13:48"
      },
      "arrivals": {
        "Kyoto": "10:09",
        "Maibara": "10:29",
        "Gifu-Hashima": "10:46",
        "Nagoya": "11:02",
        "Mikawa-Anjo": "11:19",
        "Toyohashi": "11:36",
        "Hamamatsu": "11:53",
        "Kakegawa": "12:08",
        "Shizuoka": "12:23",
        "Shin-Fuji": "12:36",
        "Mishima": "12:49",
        "Atami": "13:01",
        "Odawara": "13:09",
        "Shin-Yokohama": "13:29",
        "Shinagawa": "13:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128711.html"
    },
    {
      "type": "Nozomi",
      "number": 348,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:00",
        "Kyoto": "10:16",
        "Nagoya": "10:51",
        "Shin-Yokohama": "12:09",
        "Shinagawa": "12:21",
        "Tokyo": "12:27"
      },
      "arrivals": {
        "Kyoto": "10:14",
        "Nagoya": "10:50",
        "Shin-Yokohama": "12:08",
        "Shinagawa": "12:20"
      },
      "days": "07ee00000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027561.html"
    },
    {
      "type": "Nozomi",
      "number": 90,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "10:03",
        "Okayama": "10:40",
        "Himeji": "10:59",
        "Shin-Kobe": "11:16",
        "Shin-Osaka": "11:30",
        "Kyoto": "11:45",
        "Nagoya": "12:20",
        "Shin-Yokohama": "13:38",
        "Shinagawa": "13:50",
        "Tokyo": "13:57"
      },
      "arrivals": {
        "Okayama": "10:39",
        "Himeji": "10:58",
        "Shin-Kobe": "11:15",
        "Shin-Osaka": "11:28",
        "Kyoto": "11:43",
        "Nagoya": "12:19",
        "Shin-Yokohama": "13:37",
        "Shinagawa": "13:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062321.html"
    },
    {
      "type": "Nozomi",
      "number": 138,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:06",
        "Kokura": "10:23",
        "Hiroshima": "11:12",
        "Fukuyama": "11:35",
        "Okayama": "11:52",
        "Shin-Kobe": "12:24",
        "Shin-Osaka": "12:39",
        "Kyoto": "12:54",
        "Nagoya": "13:29",
        "Shin-Yokohama": "14:48",
        "Shinagawa": "14:59",
        "Tokyo": "15:06"
      },
      "arrivals": {
        "Kokura": "10:22",
        "Hiroshima": "11:11",
        "Fukuyama": "11:34",
        "Okayama": "11:51",
        "Shin-Kobe": "12:23",
        "Shin-Osaka": "12:37",
        "Kyoto": "12:53",
        "Nagoya": "13:28",
        "Shin-Yokohama": "14:47",
        "Shinagawa": "14:58"
      },
      "days": "000f000040c0080288000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089582.html"
    },
    {
      "type": "Nozomi",
      "number": 138,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "11:12",
        "Fukuyama": "11:35",
        "Okayama": "11:52",
        "Shin-Kobe": "12:24",
        "Shin-Osaka": "12:39",
        "Kyoto": "12:54",
        "Nagoya": "13:29",
        "Shin-Yokohama": "14:48",
        "Shinagawa": "14:59",
        "Tokyo": "15:06"
      },
      "arrivals": {
        "Fukuyama": "11:34",
        "Okayama": "11:51",
        "Shin-Kobe": "12:23",
        "Shin-Osaka": "12:37",
        "Kyoto": "12:53",
        "Nagoya": "13:28",
        "Shin-Yokohama": "14:47",
        "Shinagawa": "14:58"
      },
      "days": "000000000001000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062921.html"
    },
    {
      "type": "Nozomi",
      "number": 20,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:15",
        "Kokura": "10:31",
        "Hiroshima": "11:18",
        "Fukuyama": "11:41",
        "Okayama": "11:58",
        "Shin-Kobe": "12:30",
        "Shin-Osaka": "12:45",
        "Kyoto": "13:01",
        "Nagoya": "13:36",
        "Shin-Yokohama": "14:58",
        "Shinagawa": "15:09",
        "Tokyo": "15:15"
      },
      "arrivals": {
        "Kokura": "10:30",
        "Hiroshima": "11:17",
        "Fukuyama": "11:41",
        "Okayama": "11:57",
        "Shin-Kobe": "12:29",
        "Shin-Osaka": "12:43",
        "Kyoto": "12:59",
        "Nagoya": "13:34",
        "Shin-Yokohama": "14:57",
        "Shinagawa": "15:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/008311.html"
    },
    {
      "type": "Nozomi",
      "number": 248,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:15",
        "Kyoto": "10:30",
        "Nagoya": "11:06",
        "Shin-Yokohama": "12:27",
        "Shinagawa": "12:39",
        "Tokyo": "12:45"
      },
      "arrivals": {
        "Kyoto": "10:29",
        "Nagoya": "11:04",
        "Shin-Yokohama": "12:26",
        "Shinagawa": "12:38"
      },
      "days": "f009efdfb77ff5f9f7f7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089311.html"
    },
    {
      "type": "Hikari",
      "number": 646,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:18",
        "Kyoto": "10:33",
        "Maibara": "10:57",
        "Gifu-Hashima": "11:15",
        "Nagoya": "11:31",
        "Odawara": "12:39",
        "Shin-Yokohama": "12:54",
        "Shinagawa": "13:06",
        "Tokyo": "13:12"
      },
      "arrivals": {
        "Kyoto": "10:31",
        "Maibara": "10:52",
        "Gifu-Hashima": "11:09",
        "Nagoya": "11:25",
        "Odawara": "12:38",
        "Shin-Yokohama": "12:53",
        "Shinagawa": "13:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027141.html"
    },
    {
      "type": "Nozomi",
      "number": 352,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:21",
        "Kyoto": "10:36",
        "Nagoya": "11:12",
        "Shin-Yokohama": "12:33",
        "Shinagawa": "12:44",
        "Tokyo": "12:51"
      },
      "arrivals": {
        "Kyoto": "10:35",
        "Nagoya": "11:10",
        "Shin-Yokohama": "12:32",
        "Shinagawa": "12:43"
      },
      "days": "ffeff3e7c58f5ffef8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027541.html"
    },
    {
      "type": "Hikari",
      "number": 706,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "10:36",
        "Aioi": "11:00",
        "Himeji": "11:11",
        "Nishi-Akashi": "11:24",
        "Shin-Kobe": "11:34",
        "Shin-Osaka": "11:48",
        "Kyoto": "12:07",
        "Nagoya": "12:43",
        "Hamamatsu": "13:17",
        "Shizuoka": "13:41",
        "Mishima": "13:58",
        "Shin-Yokohama": "14:25",
        "Shinagawa": "14:36",
        "Tokyo": "14:42"
      },
      "arrivals": {
        "Aioi": "10:51",
        "Himeji": "11:07",
        "Nishi-Akashi": "11:21",
        "Shin-Kobe": "11:33",
        "Shin-Osaka": "11:46",
        "Kyoto": "12:02",
        "Nagoya": "12:42",
        "Hamamatsu": "13:13",
        "Shizuoka": "13:37",
        "Mishima": "13:57",
        "Shin-Yokohama": "14:24",
        "Shinagawa": "14:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128121.html"
    },
    {
      "type": "Nozomi",
      "number": 22,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:36",
        "Kokura": "10:52",
        "Shin-Yamaguchi": "11:11",
        "Hiroshima": "11:43",
        "Okayama": "12:20",
        "Shin-Kobe": "12:52",
        "Shin-Osaka": "13:06",
        "Kyoto": "13:21",
        "Nagoya": "13:57",
        "Shin-Yokohama": "15:15",
        "Shinagawa": "15:26",
        "Tokyo": "15:33"
      },
      "arrivals": {
        "Kokura": "10:51",
        "Shin-Yamaguchi": "11:10",
        "Hiroshima": "11:42",
        "Okayama": "12:19",
        "Shin-Kobe": "12:51",
        "Shin-Osaka": "13:04",
        "Kyoto": "13:19",
        "Nagoya": "13:55",
        "Shin-Yokohama": "15:14",
        "Shinagawa": "15:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/008921.html"
    },
    {
      "type": "Kodama",
      "number": 814,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "10:38",
        "Mikawa-Anjo": "10:52",
        "Toyohashi": "11:09",
        "Hamamatsu": "11:25",
        "Kakegawa": "11:38",
        "Shizuoka": "11:57",
        "Shin-Fuji": "12:13",
        "Mishima": "12:27",
        "Atami": "12:35",
        "Odawara": "12:45",
        "Shin-Yokohama": "13:00",
        "Shinagawa": "13:12",
        "Tokyo": "13:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "10:48",
        "Toyohashi": "11:04",
        "Hamamatsu": "11:21",
        "Kakegawa": "11:37",
        "Shizuoka": "11:52",
        "Shin-Fuji": "12:07",
        "Mishima": "12:22",
        "Atami": "12:34",
        "Odawara": "12:42",
        "Shin-Yokohama": "12:59",
        "Shinagawa": "13:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128861.html"
    },
    {
      "type": "Nozomi",
      "number": 358,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:39",
        "Kyoto": "10:54",
        "Nagoya": "11:29",
        "Shin-Yokohama": "12:48",
        "Shinagawa": "12:59",
        "Tokyo": "13:06"
      },
      "arrivals": {
        "Kyoto": "10:53",
        "Nagoya": "11:28",
        "Shin-Yokohama": "12:47",
        "Shinagawa": "12:58"
      },
      "days": "b01e8471e182d7bbf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027501.html"
    },
    {
      "type": "Nozomi",
      "number": 360,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:51",
        "Kyoto": "11:06",
        "Nagoya": "11:41",
        "Shin-Yokohama": "13:03",
        "Shinagawa": "13:14",
        "Tokyo": "13:21"
      },
      "arrivals": {
        "Kyoto": "11:04",
        "Nagoya": "11:39",
        "Shin-Yokohama": "13:02",
        "Shinagawa": "13:13"
      },
      "days": "04ef00000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027491.html"
    },
    {
      "type": "Kodama",
      "number": 820,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:54",
        "Kyoto": "11:10",
        "Maibara": "11:33",
        "Gifu-Hashima": "11:51",
        "Nagoya": "12:08",
        "Mikawa-Anjo": "12:24",
        "Toyohashi": "12:41",
        "Hamamatsu": "12:55",
        "Kakegawa": "13:10",
        "Shizuoka": "13:25",
        "Shin-Fuji": "13:41",
        "Mishima": "13:54",
        "Atami": "14:02",
        "Odawara": "14:14",
        "Shin-Yokohama": "14:30",
        "Shinagawa": "14:41",
        "Tokyo": "14:48"
      },
      "arrivals": {
        "Kyoto": "11:09",
        "Maibara": "11:29",
        "Gifu-Hashima": "11:46",
        "Nagoya": "12:02",
        "Mikawa-Anjo": "12:19",
        "Toyohashi": "12:36",
        "Hamamatsu": "12:53",
        "Kakegawa": "13:06",
        "Shizuoka": "13:23",
        "Shin-Fuji": "13:36",
        "Mishima": "13:49",
        "Atami": "14:01",
        "Odawara": "14:09",
        "Shin-Yokohama": "14:29",
        "Shinagawa": "14:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128721.html"
    },
    {
      "type": "Nozomi",
      "number": 362,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:57",
        "Kyoto": "11:13",
        "Nagoya": "11:49",
        "Shin-Yokohama": "13:07",
        "Shinagawa": "13:18",
        "Tokyo": "13:24"
      },
      "arrivals": {
        "Kyoto": "11:11",
        "Nagoya": "11:47",
        "Shin-Yokohama": "13:06",
        "Shinagawa": "13:17"
      },
      "days": "f010ed5bbd7ff5f9f4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027481.html"
    },
    {
      "type": "Nozomi",
      "number": 92,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "11:03",
        "Okayama": "11:40",
        "Himeji": "11:59",
        "Shin-Kobe": "12:16",
        "Shin-Osaka": "12:30",
        "Kyoto": "12:45",
        "Nagoya": "13:20",
        "Shin-Yokohama": "14:38",
        "Shinagawa": "14:50",
        "Tokyo": "14:57"
      },
      "arrivals": {
        "Okayama": "11:39",
        "Himeji": "11:58",
        "Shin-Kobe": "12:15",
        "Shin-Osaka": "12:28",
        "Kyoto": "12:43",
        "Nagoya": "13:19",
        "Shin-Yokohama": "14:37",
        "Shinagawa": "14:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062341.html"
    },
    {
      "type": "Nozomi",
      "number": 146,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:06",
        "Kokura": "11:23",
        "Hiroshima": "12:12",
        "Fukuyama": "12:35",
        "Okayama": "12:52",
        "Shin-Kobe": "13:24",
        "Shin-Osaka": "13:39",
        "Kyoto": "13:54",
        "Nagoya": "14:29",
        "Shin-Yokohama": "15:48",
        "Shinagawa": "15:59",
        "Tokyo": "16:06"
      },
      "arrivals": {
        "Kokura": "11:22",
        "Hiroshima": "12:11",
        "Fukuyama": "12:34",
        "Okayama": "12:51",
        "Shin-Kobe": "13:23",
        "Shin-Osaka": "13:37",
        "Kyoto": "13:53",
        "Nagoya": "14:28",
        "Shin-Yokohama": "15:47",
        "Shinagawa": "15:58"
      },
      "days": "06cf00000000800400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062961.html"
    },
    {
      "type": "Nozomi",
      "number": 146,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "12:12",
        "Fukuyama": "12:35",
        "Okayama": "12:52",
        "Shin-Kobe": "13:24",
        "Shin-Osaka": "13:39",
        "Kyoto": "13:54",
        "Nagoya": "14:29",
        "Shin-Yokohama": "15:48",
        "Shinagawa": "15:59",
        "Tokyo": "16:06"
      },
      "arrivals": {
        "Fukuyama": "12:34",
        "Okayama": "12:51",
        "Shin-Kobe": "13:23",
        "Shin-Osaka": "13:37",
        "Kyoto": "13:53",
        "Nagoya": "14:28",
        "Shin-Yokohama": "15:47",
        "Shinagawa": "15:58"
      },
      "days": "002034000000000a80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062941.html"
    },
    {
      "type": "Nozomi",
      "number": 24,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:15",
        "Kokura": "11:31",
        "Hiroshima": "12:18",
        "Fukuyama": "12:41",
        "Okayama": "12:58",
        "Shin-Kobe": "13:30",
        "Shin-Osaka": "13:45",
        "Kyoto": "14:01",
        "Nagoya": "14:36",
        "Shin-Yokohama": "15:57",
        "Shinagawa": "16:09",
        "Tokyo": "16:15"
      },
      "arrivals": {
        "Kokura": "11:30",
        "Hiroshima": "12:17",
        "Fukuyama": "12:41",
        "Okayama": "12:57",
        "Shin-Kobe": "13:29",
        "Shin-Osaka": "13:43",
        "Kyoto": "13:59",
        "Nagoya": "14:34",
        "Shin-Yokohama": "15:56",
        "Shinagawa": "16:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023561.html"
    },
    {
      "type": "Nozomi",
      "number": 250,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:15",
        "Kyoto": "11:30",
        "Nagoya": "12:06",
        "Shin-Yokohama": "13:27",
        "Shinagawa": "13:39",
        "Tokyo": "13:45"
      },
      "arrivals": {
        "Kyoto": "11:29",
        "Nagoya": "12:04",
        "Shin-Yokohama": "13:26",
        "Shinagawa": "13:38"
      },
      "days": "f01feddefb7ef7f9f7ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075821.html"
    },
    {
      "type": "Hikari",
      "number": 648,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:18",
        "Kyoto": "11:33",
        "Maibara": "11:57",
        "Gifu-Hashima": "12:15",
        "Nagoya": "12:31",
        "Toyohashi": "12:51",
        "Shin-Yokohama": "13:55",
        "Shinagawa": "14:06",
        "Tokyo": "14:12"
      },
      "arrivals": {
        "Kyoto": "11:31",
        "Maibara": "11:52",
        "Gifu-Hashima": "12:09",
        "Nagoya": "12:25",
        "Toyohashi": "12:50",
        "Shin-Yokohama": "13:54",
        "Shinagawa": "14:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062411.html"
    },
    {
      "type": "Nozomi",
      "number": 370,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:24",
        "Kyoto": "11:39",
        "Nagoya": "12:14",
        "Shin-Yokohama": "13:35",
        "Shinagawa": "13:47",
        "Tokyo": "13:54"
      },
      "arrivals": {
        "Kyoto": "11:38",
        "Nagoya": "12:13",
        "Shin-Yokohama": "13:34",
        "Shinagawa": "13:46"
      },
      "days": "0fee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027411.html"
    },
    {
      "type": "Hikari",
      "number": 708,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "11:36",
        "Aioi": "12:00",
        "Himeji": "12:11",
        "Nishi-Akashi": "12:24",
        "Shin-Kobe": "12:34",
        "Shin-Osaka": "12:48",
        "Kyoto": "13:07",
        "Nagoya": "13:43",
        "Hamamatsu": "14:17",
        "Shizuoka": "14:41",
        "Shin-Yokohama": "15:25",
        "Shinagawa": "15:36",
        "Tokyo": "15:42"
      },
      "arrivals": {
        "Aioi": "11:51",
        "Himeji": "12:07",
        "Nishi-Akashi": "12:21",
        "Shin-Kobe": "12:33",
        "Shin-Osaka": "12:46",
        "Kyoto": "13:02",
        "Nagoya": "13:42",
        "Hamamatsu": "14:13",
        "Shizuoka": "14:37",
        "Shin-Yokohama": "15:24",
        "Shinagawa": "15:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128131.html"
    },
    {
      "type": "Nozomi",
      "number": 26,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:36",
        "Kokura": "11:52",
        "Shin-Yamaguchi": "12:11",
        "Hiroshima": "12:43",
        "Okayama": "13:20",
        "Shin-Kobe": "13:52",
        "Shin-Osaka": "14:06",
        "Kyoto": "14:21",
        "Nagoya": "14:57",
        "Shin-Yokohama": "16:15",
        "Shinagawa": "16:26",
        "Tokyo": "16:33"
      },
      "arrivals": {
        "Kokura": "11:51",
        "Shin-Yamaguchi": "12:10",
        "Hiroshima": "12:42",
        "Okayama": "13:19",
        "Shin-Kobe": "13:51",
        "Shin-Osaka": "14:04",
        "Kyoto": "14:19",
        "Nagoya": "14:55",
        "Shin-Yokohama": "16:14",
        "Shinagawa": "16:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021311.html"
    },
    {
      "type": "Kodama",
      "number": 818,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "11:38",
        "Mikawa-Anjo": "11:52",
        "Toyohashi": "12:09",
        "Hamamatsu": "12:25",
        "Kakegawa": "12:38",
        "Shizuoka": "12:57",
        "Shin-Fuji": "13:10",
        "Mishima": "13:24",
        "Atami": "13:32",
        "Odawara": "13:44",
        "Shin-Yokohama": "14:00",
        "Shinagawa": "14:12",
        "Tokyo": "14:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "11:48",
        "Toyohashi": "12:04",
        "Hamamatsu": "12:21",
        "Kakegawa": "12:37",
        "Shizuoka": "12:52",
        "Shin-Fuji": "13:07",
        "Mishima": "13:19",
        "Atami": "13:31",
        "Odawara": "13:39",
        "Shin-Yokohama": "13:59",
        "Shinagawa": "14:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128871.html"
    },
    {
      "type": "Nozomi",
      "number": 374,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:39",
        "Kyoto": "11:54",
        "Nagoya": "12:29",
        "Shin-Yokohama": "13:48",
        "Shinagawa": "13:59",
        "Tokyo": "14:06"
      },
      "arrivals": {
        "Kyoto": "11:53",
        "Nagoya": "12:28",
        "Shin-Yokohama": "13:47",
        "Shinagawa": "13:58"
      },
      "days": "f076a652fbcbd5b7f4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027401.html"
    },
    {
      "type": "Nozomi",
      "number": 150,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:42",
        "Kokura": "11:58",
        "Tokuyama": "12:27",
        "Hiroshima": "12:49",
        "Okayama": "13:28",
        "Shin-Kobe": "14:01",
        "Shin-Osaka": "14:15",
        "Kyoto": "14:30",
        "Nagoya": "15:06",
        "Shin-Yokohama": "16:27",
        "Shinagawa": "16:39",
        "Tokyo": "16:45"
      },
      "arrivals": {
        "Kokura": "11:57",
        "Tokuyama": "12:26",
        "Hiroshima": "12:48",
        "Okayama": "13:27",
        "Shin-Kobe": "14:00",
        "Shin-Osaka": "14:13",
        "Kyoto": "14:29",
        "Nagoya": "15:04",
        "Shin-Yokohama": "16:26",
        "Shinagawa": "16:38"
      },
      "days": "0bff04000000000080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062981.html"
    },
    {
      "type": "Nozomi",
      "number": 376,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:51",
        "Kyoto": "12:06",
        "Nagoya": "12:41",
        "Shin-Yokohama": "14:03",
        "Shinagawa": "14:14",
        "Tokyo": "14:21"
      },
      "arrivals": {
        "Kyoto": "12:04",
        "Nagoya": "12:39",
        "Shin-Yokohama": "14:02",
        "Shinagawa": "14:13"
      },
      "days": "00ff04000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027381.html"
    },
    {
      "type": "Kodama",
      "number": 824,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:54",
        "Kyoto": "12:10",
        "Maibara": "12:33",
        "Gifu-Hashima": "12:51",
        "Nagoya": "13:08",
        "Mikawa-Anjo": "13:24",
        "Toyohashi": "13:41",
        "Hamamatsu": "13:58",
        "Kakegawa": "14:10",
        "Shizuoka": "14:25",
        "Shin-Fuji": "14:41",
        "Mishima": "14:54",
        "Atami": "15:02",
        "Odawara": "15:14",
        "Shin-Yokohama": "15:30",
        "Shinagawa": "15:41",
        "Tokyo": "15:48"
      },
      "arrivals": {
        "Kyoto": "12:09",
        "Maibara": "12:29",
        "Gifu-Hashima": "12:46",
        "Nagoya": "13:02",
        "Mikawa-Anjo": "13:19",
        "Toyohashi": "13:36",
        "Hamamatsu": "13:53",
        "Kakegawa": "14:08",
        "Shizuoka": "14:23",
        "Shin-Fuji": "14:36",
        "Mishima": "14:49",
        "Atami": "15:01",
        "Odawara": "15:09",
        "Shin-Yokohama": "15:29",
        "Shinagawa": "15:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128731.html"
    },
    {
      "type": "Nozomi",
      "number": 378,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:57",
        "Kyoto": "12:13",
        "Nagoya": "12:49",
        "Shin-Yokohama": "14:07",
        "Shinagawa": "14:18",
        "Tokyo": "14:24"
      },
      "arrivals": {
        "Kyoto": "12:11",
        "Nagoya": "12:47",
        "Shin-Yokohama": "14:06",
        "Shinagawa": "14:17"
      },
      "days": "f000eb5f9f7ff7f9f4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027372.html"
    },
    {
      "type": "Nozomi",
      "number": 94,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "12:03",
        "Okayama": "12:40",
        "Himeji": "12:59",
        "Shin-Kobe": "13:16",
        "Shin-Osaka": "13:30",
        "Kyoto": "13:45",
        "Nagoya": "14:20",
        "Shin-Yokohama": "15:38",
        "Shinagawa": "15:50",
        "Tokyo": "15:57"
      },
      "arrivals": {
        "Okayama": "12:39",
        "Himeji": "12:58",
        "Shin-Kobe": "13:15",
        "Shin-Osaka": "13:28",
        "Kyoto": "13:43",
        "Nagoya": "14:19",
        "Shin-Yokohama": "15:37",
        "Shinagawa": "15:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062351.html"
    },
    {
      "type": "Nozomi",
      "number": 154,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:06",
        "Kokura": "12:23",
        "Hiroshima": "13:12",
        "Fukuyama": "13:35",
        "Okayama": "13:52",
        "Shin-Kobe": "14:24",
        "Shin-Osaka": "14:39",
        "Kyoto": "14:54",
        "Nagoya": "15:29",
        "Shin-Yokohama": "16:49",
        "Shinagawa": "17:00",
        "Tokyo": "17:06"
      },
      "arrivals": {
        "Kokura": "12:22",
        "Hiroshima": "13:11",
        "Fukuyama": "13:34",
        "Okayama": "13:51",
        "Shin-Kobe": "14:23",
        "Shin-Osaka": "14:37",
        "Kyoto": "14:52",
        "Nagoya": "15:28",
        "Shin-Yokohama": "16:48",
        "Shinagawa": "16:59"
      },
      "days": "0fff00000100010e80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062991.html"
    },
    {
      "type": "Nozomi",
      "number": 28,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:15",
        "Kokura": "12:31",
        "Hiroshima": "13:18",
        "Fukuyama": "13:41",
        "Okayama": "13:58",
        "Shin-Kobe": "14:30",
        "Shin-Osaka": "14:45",
        "Kyoto": "15:01",
        "Nagoya": "15:36",
        "Shin-Yokohama": "16:57",
        "Shinagawa": "17:09",
        "Tokyo": "17:15"
      },
      "arrivals": {
        "Kokura": "12:30",
        "Hiroshima": "13:17",
        "Fukuyama": "13:41",
        "Okayama": "13:57",
        "Shin-Kobe": "14:29",
        "Shin-Osaka": "14:43",
        "Kyoto": "14:59",
        "Nagoya": "15:34",
        "Shin-Yokohama": "16:56",
        "Shinagawa": "17:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023571.html"
    },
    {
      "type": "Nozomi",
      "number": 252,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:15",
        "Kyoto": "12:30",
        "Nagoya": "13:06",
        "Shin-Yokohama": "14:27",
        "Shinagawa": "14:39",
        "Tokyo": "14:45"
      },
      "arrivals": {
        "Kyoto": "12:29",
        "Nagoya": "13:04",
        "Shin-Yokohama": "14:26",
        "Shinagawa": "14:38"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/033661.html"
    },
    {
      "type": "Hikari",
      "number": 650,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:18",
        "Kyoto": "12:33",
        "Maibara": "12:57",
        "Gifu-Hashima": "13:15",
        "Nagoya": "13:31",
        "Odawara": "14:39",
        "Shin-Yokohama": "14:54",
        "Shinagawa": "15:06",
        "Tokyo": "15:12"
      },
      "arrivals": {
        "Kyoto": "12:31",
        "Maibara": "12:52",
        "Gifu-Hashima": "13:09",
        "Nagoya": "13:25",
        "Odawara": "14:38",
        "Shin-Yokohama": "14:53",
        "Shinagawa": "15:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027131.html"
    },
    {
      "type": "Nozomi",
      "number": 386,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:24",
        "Kyoto": "12:39",
        "Nagoya": "13:14",
        "Shin-Yokohama": "14:35",
        "Shinagawa": "14:47",
        "Tokyo": "14:54"
      },
      "arrivals": {
        "Kyoto": "12:38",
        "Nagoya": "13:13",
        "Shin-Yokohama": "14:34",
        "Shinagawa": "14:46"
      },
      "days": "0fef00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027331.html"
    },
    {
      "type": "Hikari",
      "number": 710,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "12:36",
        "Aioi": "13:00",
        "Himeji": "13:11",
        "Nishi-Akashi": "13:24",
        "Shin-Kobe": "13:34",
        "Shin-Osaka": "13:48",
        "Kyoto": "14:07",
        "Nagoya": "14:43",
        "Hamamatsu": "15:17",
        "Shizuoka": "15:41",
        "Mishima": "15:58",
        "Shin-Yokohama": "16:25",
        "Shinagawa": "16:36",
        "Tokyo": "16:42"
      },
      "arrivals": {
        "Aioi": "12:51",
        "Himeji": "13:07",
        "Nishi-Akashi": "13:21",
        "Shin-Kobe": "13:33",
        "Shin-Osaka": "13:46",
        "Kyoto": "14:02",
        "Nagoya": "14:42",
        "Hamamatsu": "15:13",
        "Shizuoka": "15:37",
        "Mishima": "15:57",
        "Shin-Yokohama": "16:24",
        "Shinagawa": "16:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128141.html"
    },
    {
      "type": "Nozomi",
      "number": 30,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:36",
        "Kokura": "12:52",
        "Shin-Yamaguchi": "13:11",
        "Hiroshima": "13:43",
        "Okayama": "14:20",
        "Shin-Kobe": "14:52",
        "Shin-Osaka": "15:06",
        "Kyoto": "15:22",
        "Nagoya": "15:57",
        "Shin-Yokohama": "17:15",
        "Shinagawa": "17:26",
        "Tokyo": "17:33"
      },
      "arrivals": {
        "Kokura": "12:51",
        "Shin-Yamaguchi": "13:10",
        "Hiroshima": "13:42",
        "Okayama": "14:19",
        "Shin-Kobe": "14:51",
        "Shin-Osaka": "15:04",
        "Kyoto": "15:20",
        "Nagoya": "15:56",
        "Shin-Yokohama": "17:14",
        "Shinagawa": "17:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/010/010131.html"
    },
    {
      "type": "Kodama",
      "number": 822,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "12:38",
        "Mikawa-Anjo": "12:52",
        "Toyohashi": "13:09",
        "Hamamatsu": "13:25",
        "Kakegawa": "13:38",
        "Shizuoka": "13:57",
        "Shin-Fuji": "14:13",
        "Mishima": "14:27",
        "Atami": "14:35",
        "Odawara": "14:45",
        "Shin-Yokohama": "15:00",
        "Shinagawa": "15:12",
        "Tokyo": "15:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "12:48",
        "Toyohashi": "13:04",
        "Hamamatsu": "13:21",
        "Kakegawa": "13:37",
        "Shizuoka": "13:52",
        "Shin-Fuji": "14:07",
        "Mishima": "14:22",
        "Atami": "14:34",
        "Odawara": "14:42",
        "Shin-Yokohama": "14:59",
        "Shinagawa": "15:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128881.html"
    },
    {
      "type": "Nozomi",
      "number": 390,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:39",
        "Kyoto": "12:54",
        "Nagoya": "13:29",
        "Shin-Yokohama": "14:48",
        "Shinagawa": "14:59",
        "Tokyo": "15:06"
      },
      "arrivals": {
        "Kyoto": "12:53",
        "Nagoya": "13:28",
        "Shin-Yokohama": "14:47",
        "Shinagawa": "14:58"
      },
      "days": "f0a0e67fab0ed5f974000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027311.html"
    },
    {
      "type": "Nozomi",
      "number": 158,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:42",
        "Kokura": "12:58",
        "Tokuyama": "13:27",
        "Hiroshima": "13:49",
        "Okayama": "14:28",
        "Shin-Kobe": "15:01",
        "Shin-Osaka": "15:15",
        "Kyoto": "15:30",
        "Nagoya": "16:06",
        "Shin-Yokohama": "17:27",
        "Shinagawa": "17:39",
        "Tokyo": "17:45"
      },
      "arrivals": {
        "Kokura": "12:57",
        "Tokuyama": "13:26",
        "Hiroshima": "13:48",
        "Okayama": "14:27",
        "Shin-Kobe": "15:00",
        "Shin-Osaka": "15:13",
        "Kyoto": "15:29",
        "Nagoya": "16:04",
        "Shin-Yokohama": "17:26",
        "Shinagawa": "17:38"
      },
      "days": "193e04008000810a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063001.html"
    },
    {
      "type": "Nozomi",
      "number": 158,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "13:49",
        "Okayama": "14:28",
        "Shin-Kobe": "15:01",
        "Shin-Osaka": "15:15",
        "Kyoto": "15:30",
        "Nagoya": "16:06",
        "Shin-Yokohama": "17:27",
        "Shinagawa": "17:39",
        "Tokyo": "17:45"
      },
      "arrivals": {
        "Okayama": "14:27",
        "Shin-Kobe": "15:00",
        "Shin-Osaka": "15:13",
        "Kyoto": "15:29",
        "Nagoya": "16:04",
        "Shin-Yokohama": "17:26",
        "Shinagawa": "17:38"
      },
      "days": "000100000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032571.html"
    },
    {
      "type": "Nozomi",
      "number": 392,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:51",
        "Kyoto": "13:06",
        "Nagoya": "13:41",
        "Shin-Yokohama": "15:03",
        "Shinagawa": "15:14",
        "Tokyo": "15:21"
      },
      "arrivals": {
        "Kyoto": "13:04",
        "Nagoya": "13:39",
        "Shin-Yokohama": "15:02",
        "Shinagawa": "15:13"
      },
      "days": "06ff04008000018080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027301.html"
    },
    {
      "type": "Kodama",
      "number": 828,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:54",
        "Kyoto": "13:10",
        "Maibara": "13:33",
        "Gifu-Hashima": "13:51",
        "Nagoya": "14:08",
        "Mikawa-Anjo": "14:24",
        "Toyohashi": "14:41",
        "Hamamatsu": "14:55",
        "Kakegawa": "15:10",
        "Shizuoka": "15:25",
        "Shin-Fuji": "15:41",
        "Mishima": "15:54",
        "Atami": "16:02",
        "Odawara": "16:14",
        "Shin-Yokohama": "16:30",
        "Shinagawa": "16:41",
        "Tokyo": "16:48"
      },
      "arrivals": {
        "Kyoto": "13:09",
        "Maibara": "13:29",
        "Gifu-Hashima": "13:46",
        "Nagoya": "14:02",
        "Mikawa-Anjo": "14:19",
        "Toyohashi": "14:36",
        "Hamamatsu": "14:53",
        "Kakegawa": "15:06",
        "Shizuoka": "15:23",
        "Shin-Fuji": "15:36",
        "Mishima": "15:49",
        "Atami": "16:01",
        "Odawara": "16:09",
        "Shin-Yokohama": "16:29",
        "Shinagawa": "16:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128741.html"
    },
    {
      "type": "Nozomi",
      "number": 394,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:57",
        "Kyoto": "13:13",
        "Nagoya": "13:49",
        "Shin-Yokohama": "15:07",
        "Shinagawa": "15:18",
        "Tokyo": "15:24"
      },
      "arrivals": {
        "Kyoto": "13:11",
        "Nagoya": "13:47",
        "Shin-Yokohama": "15:06",
        "Shinagawa": "15:17"
      },
      "days": "f810fbff7ffff67bf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027291.html"
    },
    {
      "type": "Nozomi",
      "number": 96,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "13:03",
        "Okayama": "13:40",
        "Himeji": "13:59",
        "Shin-Kobe": "14:16",
        "Shin-Osaka": "14:30",
        "Kyoto": "14:45",
        "Nagoya": "15:20",
        "Shin-Yokohama": "16:38",
        "Shinagawa": "16:50",
        "Tokyo": "16:57"
      },
      "arrivals": {
        "Okayama": "13:39",
        "Himeji": "13:58",
        "Shin-Kobe": "14:15",
        "Shin-Osaka": "14:28",
        "Kyoto": "14:43",
        "Nagoya": "15:18",
        "Shin-Yokohama": "16:37",
        "Shinagawa": "16:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062361.html"
    },
    {
      "type": "Nozomi",
      "number": 162,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:06",
        "Kokura": "13:23",
        "Tokuyama": "13:52",
        "Hiroshima": "14:14",
        "Okayama": "14:52",
        "Shin-Kobe": "15:24",
        "Shin-Osaka": "15:39",
        "Kyoto": "15:54",
        "Nagoya": "16:29",
        "Shin-Yokohama": "17:49",
        "Shinagawa": "18:00",
        "Tokyo": "18:06"
      },
      "arrivals": {
        "Kokura": "13:22",
        "Tokuyama": "13:52",
        "Hiroshima": "14:13",
        "Okayama": "14:51",
        "Shin-Kobe": "15:23",
        "Shin-Osaka": "15:37",
        "Kyoto": "15:52",
        "Nagoya": "16:28",
        "Shin-Yokohama": "17:48",
        "Shinagawa": "17:59"
      },
      "days": "0fff00002002500c04000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063011.html"
    },
    {
      "type": "Nozomi",
      "number": 162,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "14:14",
        "Okayama": "14:52",
        "Shin-Kobe": "15:24",
        "Shin-Osaka": "15:39",
        "Kyoto": "15:54",
        "Nagoya": "16:29",
        "Shin-Yokohama": "17:49",
        "Shinagawa": "18:00",
        "Tokyo": "18:06"
      },
      "arrivals": {
        "Okayama": "14:51",
        "Shin-Kobe": "15:23",
        "Shin-Osaka": "15:37",
        "Kyoto": "15:52",
        "Nagoya": "16:28",
        "Shin-Yokohama": "17:48",
        "Shinagawa": "17:59"
      },
      "days": "000004000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176951.html"
    },
    {
      "type": "Nozomi",
      "number": 398,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:09",
        "Kyoto": "13:24",
        "Nagoya": "13:59",
        "Shin-Yokohama": "15:17",
        "Shinagawa": "15:29",
        "Tokyo": "15:36"
      },
      "arrivals": {
        "Kyoto": "13:22",
        "Nagoya": "13:58",
        "Shin-Yokohama": "15:16",
        "Shinagawa": "15:28"
      },
      "days": "03ff04000000030c80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027271.html"
    },
    {
      "type": "Nozomi",
      "number": 32,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:15",
        "Kokura": "13:31",
        "Hiroshima": "14:18",
        "Fukuyama": "14:41",
        "Okayama": "14:58",
        "Shin-Kobe": "15:30",
        "Shin-Osaka": "15:45",
        "Kyoto": "16:01",
        "Nagoya": "16:36",
        "Shin-Yokohama": "17:57",
        "Shinagawa": "18:09",
        "Tokyo": "18:15"
      },
      "arrivals": {
        "Kokura": "13:30",
        "Hiroshima": "14:17",
        "Fukuyama": "14:41",
        "Okayama": "14:57",
        "Shin-Kobe": "15:29",
        "Shin-Osaka": "15:43",
        "Kyoto": "15:59",
        "Nagoya": "16:34",
        "Shin-Yokohama": "17:56",
        "Shinagawa": "18:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019881.html"
    },
    {
      "type": "Nozomi",
      "number": 254,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:15",
        "Kyoto": "13:30",
        "Nagoya": "14:06",
        "Shin-Yokohama": "15:27",
        "Shinagawa": "15:39",
        "Tokyo": "15:45"
      },
      "arrivals": {
        "Kyoto": "13:29",
        "Nagoya": "14:04",
        "Shin-Yokohama": "15:26",
        "Shinagawa": "15:38"
      },
      "days": "fff0ffffffffffffffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110791.html"
    },
    {
      "type": "Hikari",
      "number": 652,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:18",
        "Kyoto": "13:33",
        "Maibara": "13:57",
        "Gifu-Hashima": "14:15",
        "Nagoya": "14:31",
        "Toyohashi": "14:51",
        "Shin-Yokohama": "15:55",
        "Shinagawa": "16:06",
        "Tokyo": "16:12"
      },
      "arrivals": {
        "Kyoto": "13:31",
        "Maibara": "13:52",
        "Gifu-Hashima": "14:09",
        "Nagoya": "14:25",
        "Toyohashi": "14:50",
        "Shin-Yokohama": "15:54",
        "Shinagawa": "16:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062421.html"
    },
    {
      "type": "Nozomi",
      "number": 400,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:21",
        "Kyoto": "13:36",
        "Nagoya": "14:12",
        "Shin-Yokohama": "15:33",
        "Shinagawa": "15:44",
        "Tokyo": "15:51"
      },
      "arrivals": {
        "Kyoto": "13:35",
        "Nagoya": "14:10",
        "Shin-Yokohama": "15:32",
        "Shinagawa": "15:43"
      },
      "days": "9fff8450a142b19ed4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027262.html"
    },
    {
      "type": "Nozomi",
      "number": 402,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:24",
        "Kyoto": "13:39",
        "Nagoya": "14:14",
        "Shin-Yokohama": "15:35",
        "Shinagawa": "15:47",
        "Tokyo": "15:54"
      },
      "arrivals": {
        "Kyoto": "13:38",
        "Nagoya": "14:13",
        "Shin-Yokohama": "15:34",
        "Shinagawa": "15:46"
      },
      "days": "00ee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027251.html"
    },
    {
      "type": "Nozomi",
      "number": 156,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "13:29",
        "Okayama": "14:05",
        "Himeji": "14:26",
        "Shin-Kobe": "14:42",
        "Shin-Osaka": "14:57",
        "Kyoto": "15:14",
        "Nagoya": "15:49",
        "Shin-Yokohama": "17:07",
        "Shinagawa": "17:18",
        "Tokyo": "17:24"
      },
      "arrivals": {
        "Okayama": "14:04",
        "Himeji": "14:25",
        "Shin-Kobe": "14:41",
        "Shin-Osaka": "14:55",
        "Kyoto": "15:12",
        "Nagoya": "15:48",
        "Shin-Yokohama": "17:06",
        "Shinagawa": "17:17"
      },
      "days": "0ffe00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/030961.html"
    },
    {
      "type": "Nozomi",
      "number": 156,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:27",
        "Kokura": "12:43",
        "Hiroshima": "13:29",
        "Okayama": "14:05",
        "Himeji": "14:26",
        "Shin-Kobe": "14:42",
        "Shin-Osaka": "14:57",
        "Kyoto": "15:14",
        "Nagoya": "15:49",
        "Shin-Yokohama": "17:07",
        "Shinagawa": "17:18",
        "Tokyo": "17:24"
      },
      "arrivals": {
        "Kokura": "12:42",
        "Hiroshima": "13:28",
        "Okayama": "14:04",
        "Himeji": "14:25",
        "Shin-Kobe": "14:41",
        "Shin-Osaka": "14:55",
        "Kyoto": "15:12",
        "Nagoya": "15:48",
        "Shin-Yokohama": "17:06",
        "Shinagawa": "17:17"
      },
      "days": "000104000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027651.html"
    },
    {
      "type": "Hikari",
      "number": 712,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "13:36",
        "Aioi": "14:00",
        "Himeji": "14:11",
        "Nishi-Akashi": "14:24",
        "Shin-Kobe": "14:34",
        "Shin-Osaka": "14:48",
        "Kyoto": "15:07",
        "Nagoya": "15:43",
        "Hamamatsu": "16:17",
        "Shizuoka": "16:41",
        "Shin-Yokohama": "17:25",
        "Shinagawa": "17:36",
        "Tokyo": "17:42"
      },
      "arrivals": {
        "Aioi": "13:51",
        "Himeji": "14:07",
        "Nishi-Akashi": "14:21",
        "Shin-Kobe": "14:33",
        "Shin-Osaka": "14:46",
        "Kyoto": "15:02",
        "Nagoya": "15:42",
        "Hamamatsu": "16:13",
        "Shizuoka": "16:37",
        "Shin-Yokohama": "17:24",
        "Shinagawa": "17:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128151.html"
    },
    {
      "type": "Nozomi",
      "number": 34,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:36",
        "Kokura": "13:52",
        "Shin-Yamaguchi": "14:11",
        "Hiroshima": "14:43",
        "Okayama": "15:20",
        "Shin-Kobe": "15:52",
        "Shin-Osaka": "16:06",
        "Kyoto": "16:22",
        "Nagoya": "16:57",
        "Shin-Yokohama": "18:15",
        "Shinagawa": "18:26",
        "Tokyo": "18:33"
      },
      "arrivals": {
        "Kokura": "13:51",
        "Shin-Yamaguchi": "14:10",
        "Hiroshima": "14:42",
        "Okayama": "15:19",
        "Shin-Kobe": "15:51",
        "Shin-Osaka": "16:04",
        "Kyoto": "16:20",
        "Nagoya": "16:56",
        "Shin-Yokohama": "18:14",
        "Shinagawa": "18:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023551.html"
    },
    {
      "type": "Kodama",
      "number": 826,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "13:38",
        "Mikawa-Anjo": "13:52",
        "Toyohashi": "14:09",
        "Hamamatsu": "14:25",
        "Kakegawa": "14:38",
        "Shizuoka": "14:57",
        "Shin-Fuji": "15:10",
        "Mishima": "15:24",
        "Atami": "15:32",
        "Odawara": "15:44",
        "Shin-Yokohama": "16:00",
        "Shinagawa": "16:12",
        "Tokyo": "16:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "13:48",
        "Toyohashi": "14:04",
        "Hamamatsu": "14:21",
        "Kakegawa": "14:37",
        "Shizuoka": "14:52",
        "Shin-Fuji": "15:07",
        "Mishima": "15:19",
        "Atami": "15:31",
        "Odawara": "15:39",
        "Shin-Yokohama": "15:59",
        "Shinagawa": "16:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128891.html"
    },
    {
      "type": "Nozomi",
      "number": 406,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:39",
        "Kyoto": "13:54",
        "Nagoya": "14:29",
        "Shin-Yokohama": "15:48",
        "Shinagawa": "15:59",
        "Tokyo": "16:06"
      },
      "arrivals": {
        "Kyoto": "13:53",
        "Nagoya": "14:28",
        "Shin-Yokohama": "15:47",
        "Shinagawa": "15:58"
      },
      "days": "f110c2f3f3ef77f174000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027231.html"
    },
    {
      "type": "Nozomi",
      "number": 168,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:42",
        "Kokura": "13:58",
        "Tokuyama": "14:27",
        "Hiroshima": "14:49",
        "Okayama": "15:28",
        "Shin-Kobe": "16:01",
        "Shin-Osaka": "16:15",
        "Kyoto": "16:30",
        "Nagoya": "17:06",
        "Shin-Yokohama": "18:27",
        "Shinagawa": "18:39",
        "Tokyo": "18:45"
      },
      "arrivals": {
        "Kokura": "13:57",
        "Tokuyama": "14:26",
        "Hiroshima": "14:48",
        "Okayama": "15:27",
        "Shin-Kobe": "16:00",
        "Shin-Osaka": "16:13",
        "Kyoto": "16:29",
        "Nagoya": "17:04",
        "Shin-Yokohama": "18:26",
        "Shinagawa": "18:38"
      },
      "days": "07ff04000140830c80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027471.html"
    },
    {
      "type": "Nozomi",
      "number": 168,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "14:49",
        "Okayama": "15:28",
        "Shin-Kobe": "16:01",
        "Shin-Osaka": "16:15",
        "Kyoto": "16:30",
        "Nagoya": "17:06",
        "Shin-Yokohama": "18:27",
        "Shinagawa": "18:39",
        "Tokyo": "18:45"
      },
      "arrivals": {
        "Okayama": "15:27",
        "Shin-Kobe": "16:00",
        "Shin-Osaka": "16:13",
        "Kyoto": "16:29",
        "Nagoya": "17:04",
        "Shin-Yokohama": "18:26",
        "Shinagawa": "18:38"
      },
      "days": "000000000002000004000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031651.html"
    },
    {
      "type": "Nozomi",
      "number": 408,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:51",
        "Kyoto": "14:06",
        "Nagoya": "14:41",
        "Shin-Yokohama": "16:03",
        "Shinagawa": "16:14",
        "Tokyo": "16:21"
      },
      "arrivals": {
        "Kyoto": "14:04",
        "Nagoya": "14:39",
        "Shin-Yokohama": "16:02",
        "Shinagawa": "16:13"
      },
      "days": "0bff0410a800010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027221.html"
    },
    {
      "type": "Kodama",
      "number": 832,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:54",
        "Kyoto": "14:10",
        "Maibara": "14:33",
        "Gifu-Hashima": "14:51",
        "Nagoya": "15:08",
        "Mikawa-Anjo": "15:23",
        "Toyohashi": "15:40",
        "Hamamatsu": "15:56",
        "Kakegawa": "16:10",
        "Shizuoka": "16:26",
        "Shin-Fuji": "16:41",
        "Mishima": "16:54",
        "Atami": "17:02",
        "Odawara": "17:14",
        "Shin-Yokohama": "17:30",
        "Shinagawa": "17:41",
        "Tokyo": "17:48"
      },
      "arrivals": {
        "Kyoto": "14:09",
        "Maibara": "14:29",
        "Gifu-Hashima": "14:46",
        "Nagoya": "15:02",
        "Mikawa-Anjo": "15:18",
        "Toyohashi": "15:35",
        "Hamamatsu": "15:52",
        "Kakegawa": "16:07",
        "Shizuoka": "16:23",
        "Shin-Fuji": "16:36",
        "Mishima": "16:50",
        "Atami": "17:01",
        "Odawara": "17:09",
        "Shin-Yokohama": "17:29",
        "Shinagawa": "17:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128751.html"
    },
    {
      "type": "Nozomi",
      "number": 410,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:57",
        "Kyoto": "14:13",
        "Nagoya": "14:49",
        "Shin-Yokohama": "16:07",
        "Shinagawa": "16:18",
        "Tokyo": "16:24"
      },
      "arrivals": {
        "Kyoto": "14:11",
        "Nagoya": "14:47",
        "Shin-Yokohama": "16:06",
        "Shinagawa": "16:17"
      },
      "days": "f010ef6e5ffff7fbfc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027211.html"
    },
    {
      "type": "Nozomi",
      "number": 170,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:00",
        "Kokura": "14:16",
        "Shin-Yamaguchi": "14:36",
        "Hiroshima": "15:08",
        "Okayama": "15:46",
        "Shin-Kobe": "16:19",
        "Shin-Osaka": "16:33",
        "Kyoto": "16:48",
        "Nagoya": "17:22",
        "Shin-Yokohama": "18:41",
        "Shinagawa": "18:53",
        "Tokyo": "19:00"
      },
      "arrivals": {
        "Kokura": "14:15",
        "Shin-Yamaguchi": "14:35",
        "Hiroshima": "15:07",
        "Okayama": "15:45",
        "Shin-Kobe": "16:18",
        "Shin-Osaka": "16:31",
        "Kyoto": "16:46",
        "Nagoya": "17:21",
        "Shin-Yokohama": "18:40",
        "Shinagawa": "18:52"
      },
      "days": "037f00000000000004000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027451.html"
    },
    {
      "type": "Nozomi",
      "number": 170,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "15:08",
        "Okayama": "15:46",
        "Shin-Kobe": "16:19",
        "Shin-Osaka": "16:33",
        "Kyoto": "16:48",
        "Nagoya": "17:22",
        "Shin-Yokohama": "18:41",
        "Shinagawa": "18:53",
        "Tokyo": "19:00"
      },
      "arrivals": {
        "Okayama": "15:45",
        "Shin-Kobe": "16:18",
        "Shin-Osaka": "16:31",
        "Kyoto": "16:46",
        "Nagoya": "17:21",
        "Shin-Yokohama": "18:40",
        "Shinagawa": "18:52"
      },
      "days": "000000008000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031661.html"
    },
    {
      "type": "Nozomi",
      "number": 412,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:00",
        "Kyoto": "14:16",
        "Nagoya": "14:51",
        "Shin-Yokohama": "16:09",
        "Shinagawa": "16:21",
        "Tokyo": "16:27"
      },
      "arrivals": {
        "Kyoto": "14:14",
        "Nagoya": "14:50",
        "Shin-Yokohama": "16:08",
        "Shinagawa": "16:20"
      },
      "days": "00ff0410a000010280000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027201.html"
    },
    {
      "type": "Nozomi",
      "number": 98,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "14:03",
        "Okayama": "14:40",
        "Himeji": "14:59",
        "Shin-Kobe": "15:16",
        "Shin-Osaka": "15:30",
        "Kyoto": "15:45",
        "Nagoya": "16:20",
        "Shin-Yokohama": "17:38",
        "Shinagawa": "17:50",
        "Tokyo": "17:57"
      },
      "arrivals": {
        "Okayama": "14:39",
        "Himeji": "14:58",
        "Shin-Kobe": "15:15",
        "Shin-Osaka": "15:28",
        "Kyoto": "15:43",
        "Nagoya": "16:18",
        "Shin-Yokohama": "17:37",
        "Shinagawa": "17:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062371.html"
    },
    {
      "type": "Nozomi",
      "number": 172,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:06",
        "Kokura": "14:23",
        "Hiroshima": "15:12",
        "Fukuyama": "15:35",
        "Okayama": "15:52",
        "Shin-Kobe": "16:24",
        "Shin-Osaka": "16:39",
        "Kyoto": "16:54",
        "Nagoya": "17:29",
        "Shin-Yokohama": "18:49",
        "Shinagawa": "19:00",
        "Tokyo": "19:06"
      },
      "arrivals": {
        "Kokura": "14:22",
        "Hiroshima": "15:11",
        "Fukuyama": "15:34",
        "Okayama": "15:51",
        "Shin-Kobe": "16:23",
        "Shin-Osaka": "16:37",
        "Kyoto": "16:52",
        "Nagoya": "17:28",
        "Shin-Yokohama": "18:48",
        "Shinagawa": "18:59"
      },
      "days": "0fef04502100860fb4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027421.html"
    },
    {
      "type": "Nozomi",
      "number": 172,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "15:12",
        "Fukuyama": "15:35",
        "Okayama": "15:52",
        "Shin-Kobe": "16:24",
        "Shin-Osaka": "16:39",
        "Kyoto": "16:54",
        "Nagoya": "17:29",
        "Shin-Yokohama": "18:49",
        "Shinagawa": "19:00",
        "Tokyo": "19:06"
      },
      "arrivals": {
        "Fukuyama": "15:34",
        "Okayama": "15:51",
        "Shin-Kobe": "16:23",
        "Shin-Osaka": "16:37",
        "Kyoto": "16:52",
        "Nagoya": "17:28",
        "Shin-Yokohama": "18:48",
        "Shinagawa": "18:59"
      },
      "days": "101000000200510000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176961.html"
    },
    {
      "type": "Nozomi",
      "number": 414,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:09",
        "Kyoto": "14:24",
        "Nagoya": "14:59",
        "Shin-Yokohama": "16:17",
        "Shinagawa": "16:29",
        "Tokyo": "16:36"
      },
      "arrivals": {
        "Kyoto": "14:22",
        "Nagoya": "14:58",
        "Shin-Yokohama": "16:16",
        "Shinagawa": "16:28"
      },
      "days": "02ff04000040830a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034381.html"
    },
    {
      "type": "Nozomi",
      "number": 36,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:15",
        "Kokura": "14:31",
        "Hiroshima": "15:18",
        "Fukuyama": "15:41",
        "Okayama": "15:58",
        "Shin-Kobe": "16:30",
        "Shin-Osaka": "16:45",
        "Kyoto": "17:01",
        "Nagoya": "17:36",
        "Shin-Yokohama": "18:57",
        "Shinagawa": "19:09",
        "Tokyo": "19:15"
      },
      "arrivals": {
        "Kokura": "14:30",
        "Hiroshima": "15:17",
        "Fukuyama": "15:41",
        "Okayama": "15:57",
        "Shin-Kobe": "16:29",
        "Shin-Osaka": "16:43",
        "Kyoto": "16:59",
        "Nagoya": "17:34",
        "Shin-Yokohama": "18:56",
        "Shinagawa": "19:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023511.html"
    },
    {
      "type": "Nozomi",
      "number": 256,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:15",
        "Kyoto": "14:30",
        "Nagoya": "15:06",
        "Shin-Yokohama": "16:27",
        "Shinagawa": "16:39",
        "Tokyo": "16:45"
      },
      "arrivals": {
        "Kyoto": "14:29",
        "Nagoya": "15:04",
        "Shin-Yokohama": "16:26",
        "Shinagawa": "16:38"
      },
      "days": "f400fbffffffffff7fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110801.html"
    },
    {
      "type": "Hikari",
      "number": 654,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:18",
        "Kyoto": "14:33",
        "Maibara": "14:56",
        "Gifu-Hashima": "15:14",
        "Nagoya": "15:25",
        "Odawara": "16:36",
        "Shin-Yokohama": "16:51",
        "Shinagawa": "17:03",
        "Tokyo": "17:09"
      },
      "arrivals": {
        "Kyoto": "14:31",
        "Maibara": "14:51",
        "Gifu-Hashima": "15:09",
        "Nagoya": "15:23",
        "Odawara": "16:33",
        "Shin-Yokohama": "16:50",
        "Shinagawa": "17:02"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027121.html"
    },
    {
      "type": "Nozomi",
      "number": 418,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:24",
        "Kyoto": "14:39",
        "Nagoya": "15:14",
        "Shin-Yokohama": "16:35",
        "Shinagawa": "16:47",
        "Tokyo": "16:54"
      },
      "arrivals": {
        "Kyoto": "14:37",
        "Nagoya": "15:12",
        "Shin-Yokohama": "16:34",
        "Shinagawa": "16:46"
      },
      "days": "056e00000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034361.html"
    },
    {
      "type": "Nozomi",
      "number": 420,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:33",
        "Kyoto": "14:48",
        "Nagoya": "15:22",
        "Shin-Yokohama": "16:41",
        "Shinagawa": "16:53",
        "Tokyo": "17:00"
      },
      "arrivals": {
        "Kyoto": "14:46",
        "Nagoya": "15:21",
        "Shin-Yokohama": "16:40",
        "Shinagawa": "16:52"
      },
      "days": "011004000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034351.html"
    },
    {
      "type": "Hikari",
      "number": 714,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "14:36",
        "Aioi": "15:00",
        "Himeji": "15:11",
        "Nishi-Akashi": "15:24",
        "Shin-Kobe": "15:34",
        "Shin-Osaka": "15:48",
        "Kyoto": "16:07",
        "Nagoya": "16:43",
        "Hamamatsu": "17:17",
        "Shizuoka": "17:41",
        "Mishima": "17:58",
        "Shin-Yokohama": "18:25",
        "Shinagawa": "18:36",
        "Tokyo": "18:42"
      },
      "arrivals": {
        "Aioi": "14:51",
        "Himeji": "15:07",
        "Nishi-Akashi": "15:21",
        "Shin-Kobe": "15:33",
        "Shin-Osaka": "15:46",
        "Kyoto": "16:02",
        "Nagoya": "16:42",
        "Hamamatsu": "17:13",
        "Shizuoka": "17:37",
        "Mishima": "17:57",
        "Shin-Yokohama": "18:24",
        "Shinagawa": "18:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128161.html"
    },
    {
      "type": "Nozomi",
      "number": 38,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:36",
        "Kokura": "14:52",
        "Shin-Yamaguchi": "15:11",
        "Hiroshima": "15:43",
        "Okayama": "16:20",
        "Shin-Kobe": "16:52",
        "Shin-Osaka": "17:06",
        "Kyoto": "17:22",
        "Nagoya": "17:57",
        "Shin-Yokohama": "19:15",
        "Shinagawa": "19:26",
        "Tokyo": "19:33"
      },
      "arrivals": {
        "Kokura": "14:51",
        "Shin-Yamaguchi": "15:10",
        "Hiroshima": "15:42",
        "Okayama": "16:19",
        "Shin-Kobe": "16:51",
        "Shin-Osaka": "17:04",
        "Kyoto": "17:20",
        "Nagoya": "17:56",
        "Shin-Yokohama": "19:14",
        "Shinagawa": "19:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023531.html"
    },
    {
      "type": "Kodama",
      "number": 830,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "14:38",
        "Mikawa-Anjo": "14:52",
        "Toyohashi": "15:09",
        "Hamamatsu": "15:25",
        "Kakegawa": "15:38",
        "Shizuoka": "15:56",
        "Shin-Fuji": "16:11",
        "Mishima": "16:24",
        "Atami": "16:32",
        "Odawara": "16:44",
        "Shin-Yokohama": "17:00",
        "Shinagawa": "17:11",
        "Tokyo": "17:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "14:48",
        "Toyohashi": "15:04",
        "Hamamatsu": "15:21",
        "Kakegawa": "15:37",
        "Shizuoka": "15:51",
        "Shin-Fuji": "16:06",
        "Mishima": "16:20",
        "Atami": "16:31",
        "Odawara": "16:39",
        "Shin-Yokohama": "16:59",
        "Shinagawa": "17:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128901.html"
    },
    {
      "type": "Nozomi",
      "number": 422,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:39",
        "Kyoto": "14:54",
        "Nagoya": "15:29",
        "Shin-Yokohama": "16:49",
        "Shinagawa": "17:00",
        "Tokyo": "17:06"
      },
      "arrivals": {
        "Kyoto": "14:52",
        "Nagoya": "15:28",
        "Shin-Yokohama": "16:48",
        "Shinagawa": "16:59"
      },
      "days": "b00024d0a042deb134000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034341.html"
    },
    {
      "type": "Nozomi",
      "number": 178,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "15:49",
        "Okayama": "16:28",
        "Shin-Kobe": "17:01",
        "Shin-Osaka": "17:15",
        "Kyoto": "17:30",
        "Nagoya": "18:06",
        "Shin-Yokohama": "19:27",
        "Shinagawa": "19:39",
        "Tokyo": "19:45"
      },
      "arrivals": {
        "Okayama": "16:27",
        "Shin-Kobe": "17:00",
        "Shin-Osaka": "17:13",
        "Kyoto": "17:29",
        "Nagoya": "18:04",
        "Shin-Yokohama": "19:26",
        "Shinagawa": "19:38"
      },
      "days": "07ef00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031681.html"
    },
    {
      "type": "Nozomi",
      "number": 178,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:42",
        "Kokura": "14:58",
        "Shin-Yamaguchi": "15:17",
        "Hiroshima": "15:49",
        "Okayama": "16:28",
        "Shin-Kobe": "17:01",
        "Shin-Osaka": "17:15",
        "Kyoto": "17:30",
        "Nagoya": "18:06",
        "Shin-Yokohama": "19:27",
        "Shinagawa": "19:39",
        "Tokyo": "19:45"
      },
      "arrivals": {
        "Kokura": "14:57",
        "Shin-Yamaguchi": "15:16",
        "Hiroshima": "15:48",
        "Okayama": "16:27",
        "Shin-Kobe": "17:00",
        "Shin-Osaka": "17:13",
        "Kyoto": "17:29",
        "Nagoya": "18:04",
        "Shin-Yokohama": "19:26",
        "Shinagawa": "19:38"
      },
      "days": "001020002042110000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177001.html"
    },
    {
      "type": "Nozomi",
      "number": 426,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:51",
        "Kyoto": "15:06",
        "Nagoya": "15:41",
        "Shin-Yokohama": "17:03",
        "Shinagawa": "17:14",
        "Tokyo": "17:21"
      },
      "arrivals": {
        "Kyoto": "15:04",
        "Nagoya": "15:39",
        "Shin-Yokohama": "17:02",
        "Shinagawa": "17:13"
      },
      "days": "f9ffffffbf5ffffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034321.html"
    },
    {
      "type": "Kodama",
      "number": 836,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:54",
        "Kyoto": "15:10",
        "Maibara": "15:34",
        "Gifu-Hashima": "15:51",
        "Nagoya": "16:08",
        "Mikawa-Anjo": "16:23",
        "Toyohashi": "16:40",
        "Hamamatsu": "16:56",
        "Kakegawa": "17:10",
        "Shizuoka": "17:26",
        "Shin-Fuji": "17:41",
        "Mishima": "17:54",
        "Atami": "18:02",
        "Odawara": "18:14",
        "Shin-Yokohama": "18:30",
        "Shinagawa": "18:41",
        "Tokyo": "18:48"
      },
      "arrivals": {
        "Kyoto": "15:09",
        "Maibara": "15:29",
        "Gifu-Hashima": "15:46",
        "Nagoya": "16:02",
        "Mikawa-Anjo": "16:18",
        "Toyohashi": "16:35",
        "Hamamatsu": "16:52",
        "Kakegawa": "17:07",
        "Shizuoka": "17:23",
        "Shin-Fuji": "17:36",
        "Mishima": "17:50",
        "Atami": "18:01",
        "Odawara": "18:09",
        "Shin-Yokohama": "18:29",
        "Shinagawa": "18:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128761.html"
    },
    {
      "type": "Nozomi",
      "number": 428,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:57",
        "Kyoto": "15:14",
        "Nagoya": "15:49",
        "Shin-Yokohama": "17:07",
        "Shinagawa": "17:18",
        "Tokyo": "17:24"
      },
      "arrivals": {
        "Kyoto": "15:12",
        "Nagoya": "15:48",
        "Shin-Yokohama": "17:06",
        "Shinagawa": "17:17"
      },
      "days": "000000000040810a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034311.html"
    },
    {
      "type": "Nozomi",
      "number": 40,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:00",
        "Kokura": "15:16",
        "Hiroshima": "16:03",
        "Okayama": "16:40",
        "Himeji": "16:59",
        "Shin-Kobe": "17:16",
        "Shin-Osaka": "17:30",
        "Kyoto": "17:45",
        "Nagoya": "18:20",
        "Shin-Yokohama": "19:38",
        "Shinagawa": "19:50",
        "Tokyo": "19:57"
      },
      "arrivals": {
        "Kokura": "15:15",
        "Hiroshima": "16:02",
        "Okayama": "16:39",
        "Himeji": "16:58",
        "Shin-Kobe": "17:15",
        "Shin-Osaka": "17:28",
        "Kyoto": "17:43",
        "Nagoya": "18:18",
        "Shin-Yokohama": "19:37",
        "Shinagawa": "19:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023581.html"
    },
    {
      "type": "Nozomi",
      "number": 258,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:00",
        "Kyoto": "15:16",
        "Nagoya": "15:51",
        "Shin-Yokohama": "17:09",
        "Shinagawa": "17:21",
        "Tokyo": "17:27"
      },
      "arrivals": {
        "Kyoto": "15:15",
        "Nagoya": "15:50",
        "Shin-Yokohama": "17:08",
        "Shinagawa": "17:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110811.html"
    },
    {
      "type": "Nozomi",
      "number": 100,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "15:03",
        "Okayama": "15:40",
        "Himeji": "15:59",
        "Shin-Kobe": "16:16",
        "Shin-Osaka": "16:30",
        "Kyoto": "16:45",
        "Nagoya": "17:20",
        "Shin-Yokohama": "18:38",
        "Shinagawa": "18:50",
        "Tokyo": "18:57"
      },
      "arrivals": {
        "Okayama": "15:39",
        "Himeji": "15:58",
        "Shin-Kobe": "16:15",
        "Shin-Osaka": "16:28",
        "Kyoto": "16:43",
        "Nagoya": "17:18",
        "Shin-Yokohama": "18:37",
        "Shinagawa": "18:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062381.html"
    },
    {
      "type": "Nozomi",
      "number": 102,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "16:12",
        "Fukuyama": "16:35",
        "Okayama": "16:52",
        "Shin-Kobe": "17:24",
        "Shin-Osaka": "17:39",
        "Kyoto": "17:54",
        "Nagoya": "18:29",
        "Shin-Yokohama": "19:49",
        "Shinagawa": "20:00",
        "Tokyo": "20:06"
      },
      "arrivals": {
        "Fukuyama": "16:34",
        "Okayama": "16:51",
        "Shin-Kobe": "17:23",
        "Shin-Osaka": "17:37",
        "Kyoto": "17:52",
        "Nagoya": "18:28",
        "Shin-Yokohama": "19:48",
        "Shinagawa": "19:59"
      },
      "days": "f000fbbf7ffffef1ebffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089251.html"
    },
    {
      "type": "Nozomi",
      "number": 102,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:06",
        "Kokura": "15:23",
        "Hiroshima": "16:12",
        "Fukuyama": "16:35",
        "Okayama": "16:52",
        "Shin-Kobe": "17:24",
        "Shin-Osaka": "17:39",
        "Kyoto": "17:54",
        "Nagoya": "18:29",
        "Shin-Yokohama": "19:49",
        "Shinagawa": "20:00",
        "Tokyo": "20:06"
      },
      "arrivals": {
        "Kokura": "15:22",
        "Hiroshima": "16:11",
        "Fukuyama": "16:34",
        "Okayama": "16:51",
        "Shin-Kobe": "17:23",
        "Shin-Osaka": "17:37",
        "Kyoto": "17:52",
        "Nagoya": "18:28",
        "Shin-Yokohama": "19:48",
        "Shinagawa": "19:59"
      },
      "days": "0fff04408000010e14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089601.html"
    },
    {
      "type": "Nozomi",
      "number": 42,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:15",
        "Kokura": "15:31",
        "Tokuyama": "15:59",
        "Hiroshima": "16:22",
        "Okayama": "16:58",
        "Shin-Kobe": "17:30",
        "Shin-Osaka": "17:45",
        "Kyoto": "18:01",
        "Nagoya": "18:36",
        "Shin-Yokohama": "19:57",
        "Shinagawa": "20:09",
        "Tokyo": "20:15"
      },
      "arrivals": {
        "Kokura": "15:30",
        "Tokuyama": "15:58",
        "Hiroshima": "16:21",
        "Okayama": "16:57",
        "Shin-Kobe": "17:29",
        "Shin-Osaka": "17:43",
        "Kyoto": "17:59",
        "Nagoya": "18:34",
        "Shin-Yokohama": "19:56",
        "Shinagawa": "20:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023541.html"
    },
    {
      "type": "Nozomi",
      "number": 260,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:15",
        "Kyoto": "15:30",
        "Nagoya": "16:06",
        "Shin-Yokohama": "17:27",
        "Shinagawa": "17:39",
        "Tokyo": "17:45"
      },
      "arrivals": {
        "Kyoto": "15:29",
        "Nagoya": "16:04",
        "Shin-Yokohama": "17:26",
        "Shinagawa": "17:38"
      },
      "days": "e6c0fbff7fff7ef57bffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110821.html"
    },
    {
      "type": "Hikari",
      "number": 656,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:18",
        "Kyoto": "15:33",
        "Maibara": "15:56",
        "Gifu-Hashima": "16:14",
        "Nagoya": "16:25",
        "Toyohashi": "16:48",
        "Shin-Yokohama": "17:55",
        "Shinagawa": "18:06",
        "Tokyo": "18:12"
      },
      "arrivals": {
        "Kyoto": "15:31",
        "Maibara": "15:51",
        "Gifu-Hashima": "16:09",
        "Nagoya": "16:23",
        "Toyohashi": "16:44",
        "Shin-Yokohama": "17:54",
        "Shinagawa": "18:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062471.html"
    },
    {
      "type": "Nozomi",
      "number": 434,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:24",
        "Kyoto": "15:39",
        "Nagoya": "16:14",
        "Shin-Yokohama": "17:35",
        "Shinagawa": "17:47",
        "Tokyo": "17:54"
      },
      "arrivals": {
        "Kyoto": "15:37",
        "Nagoya": "16:12",
        "Shin-Yokohama": "17:34",
        "Shinagawa": "17:46"
      },
      "days": "80ff04502140938f94000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/050/054481.html"
    },
    {
      "type": "Nozomi",
      "number": 182,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:27",
        "Kokura": "15:43",
        "Hiroshima": "16:29",
        "Okayama": "17:05",
        "Himeji": "17:26",
        "Shin-Kobe": "17:42",
        "Shin-Osaka": "17:57",
        "Kyoto": "18:14",
        "Nagoya": "18:49",
        "Shin-Yokohama": "20:07",
        "Shinagawa": "20:18",
        "Tokyo": "20:24"
      },
      "arrivals": {
        "Kokura": "15:42",
        "Hiroshima": "16:28",
        "Okayama": "17:04",
        "Himeji": "17:25",
        "Shin-Kobe": "17:41",
        "Shin-Osaka": "17:55",
        "Kyoto": "18:12",
        "Nagoya": "18:48",
        "Shin-Yokohama": "20:06",
        "Shinagawa": "20:17"
      },
      "days": "018e04100000800a80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114661.html"
    },
    {
      "type": "Nozomi",
      "number": 182,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "16:29",
        "Okayama": "17:05",
        "Himeji": "17:26",
        "Shin-Kobe": "17:42",
        "Shin-Osaka": "17:57",
        "Kyoto": "18:14",
        "Nagoya": "18:49",
        "Shin-Yokohama": "20:07",
        "Shinagawa": "20:18",
        "Tokyo": "20:24"
      },
      "arrivals": {
        "Okayama": "17:04",
        "Himeji": "17:25",
        "Shin-Kobe": "17:41",
        "Shin-Osaka": "17:55",
        "Kyoto": "18:12",
        "Nagoya": "18:48",
        "Shin-Yokohama": "20:06",
        "Shinagawa": "20:17"
      },
      "days": "040000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067911.html"
    },
    {
      "type": "Nozomi",
      "number": 176,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:27",
        "Kokura": "14:43",
        "Hiroshima": "15:29",
        "Okayama": "16:07",
        "Himeji": "16:27",
        "Shin-Kobe": "16:43",
        "Shin-Osaka": "16:57",
        "Kyoto": "17:14",
        "Nagoya": "17:49",
        "Shin-Yokohama": "19:07",
        "Shinagawa": "19:18",
        "Tokyo": "19:24"
      },
      "arrivals": {
        "Kokura": "14:42",
        "Hiroshima": "15:28",
        "Okayama": "16:06",
        "Himeji": "16:26",
        "Shin-Kobe": "16:42",
        "Shin-Osaka": "16:55",
        "Kyoto": "17:12",
        "Nagoya": "17:48",
        "Shin-Yokohama": "19:06",
        "Shinagawa": "19:17"
      },
      "days": "0fef04000000800204000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027391.html"
    },
    {
      "type": "Nozomi",
      "number": 176,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "15:29",
        "Okayama": "16:07",
        "Himeji": "16:27",
        "Shin-Kobe": "16:43",
        "Shin-Osaka": "16:57",
        "Kyoto": "17:14",
        "Nagoya": "17:49",
        "Shin-Yokohama": "19:07",
        "Shinagawa": "19:18",
        "Tokyo": "19:24"
      },
      "arrivals": {
        "Okayama": "16:06",
        "Himeji": "16:26",
        "Shin-Kobe": "16:42",
        "Shin-Osaka": "16:55",
        "Kyoto": "17:12",
        "Nagoya": "17:48",
        "Shin-Yokohama": "19:06",
        "Shinagawa": "19:17"
      },
      "days": "000000000000000080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031671.html"
    },
    {
      "type": "Hikari",
      "number": 716,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "15:36",
        "Aioi": "16:00",
        "Himeji": "16:11",
        "Nishi-Akashi": "16:24",
        "Shin-Kobe": "16:34",
        "Shin-Osaka": "16:48",
        "Kyoto": "17:07",
        "Nagoya": "17:43",
        "Hamamatsu": "18:17",
        "Shizuoka": "18:41",
        "Atami": "19:05",
        "Shin-Yokohama": "19:25",
        "Shinagawa": "19:36",
        "Tokyo": "19:42"
      },
      "arrivals": {
        "Aioi": "15:51",
        "Himeji": "16:07",
        "Nishi-Akashi": "16:21",
        "Shin-Kobe": "16:33",
        "Shin-Osaka": "16:46",
        "Kyoto": "17:02",
        "Nagoya": "17:42",
        "Hamamatsu": "18:13",
        "Shizuoka": "18:37",
        "Atami": "19:04",
        "Shin-Yokohama": "19:24",
        "Shinagawa": "19:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128171.html"
    },
    {
      "type": "Nozomi",
      "number": 44,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:36",
        "Kokura": "15:52",
        "Shin-Yamaguchi": "16:11",
        "Hiroshima": "16:43",
        "Okayama": "17:20",
        "Shin-Kobe": "17:52",
        "Shin-Osaka": "18:06",
        "Kyoto": "18:22",
        "Nagoya": "18:57",
        "Shin-Yokohama": "20:15",
        "Shinagawa": "20:26",
        "Tokyo": "20:33"
      },
      "arrivals": {
        "Kokura": "15:51",
        "Shin-Yamaguchi": "16:10",
        "Hiroshima": "16:42",
        "Okayama": "17:19",
        "Shin-Kobe": "17:51",
        "Shin-Osaka": "18:04",
        "Kyoto": "18:20",
        "Nagoya": "18:56",
        "Shin-Yokohama": "20:14",
        "Shinagawa": "20:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023481.html"
    },
    {
      "type": "Kodama",
      "number": 834,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "15:38",
        "Mikawa-Anjo": "15:53",
        "Toyohashi": "16:09",
        "Hamamatsu": "16:26",
        "Kakegawa": "16:38",
        "Shizuoka": "16:56",
        "Shin-Fuji": "17:11",
        "Mishima": "17:24",
        "Atami": "17:32",
        "Odawara": "17:44",
        "Shin-Yokohama": "18:00",
        "Shinagawa": "18:11",
        "Tokyo": "18:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "15:48",
        "Toyohashi": "16:05",
        "Hamamatsu": "16:21",
        "Kakegawa": "16:36",
        "Shizuoka": "16:51",
        "Shin-Fuji": "17:06",
        "Mishima": "17:20",
        "Atami": "17:31",
        "Odawara": "17:39",
        "Shin-Yokohama": "17:59",
        "Shinagawa": "18:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128911.html"
    },
    {
      "type": "Nozomi",
      "number": 262,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:39",
        "Kyoto": "15:54",
        "Nagoya": "16:29",
        "Shin-Yokohama": "17:49",
        "Shinagawa": "18:00",
        "Tokyo": "18:06"
      },
      "arrivals": {
        "Kyoto": "15:52",
        "Nagoya": "16:28",
        "Shin-Yokohama": "17:48",
        "Shinagawa": "17:59"
      },
      "days": "f000fbffdffdaff3fbffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110831.html"
    },
    {
      "type": "Nozomi",
      "number": 184,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "15:42",
        "Kokura": "15:58",
        "Shin-Yamaguchi": "16:17",
        "Hiroshima": "16:49",
        "Okayama": "17:28",
        "Shin-Kobe": "18:01",
        "Shin-Osaka": "18:15",
        "Kyoto": "18:30",
        "Nagoya": "19:06",
        "Shin-Yokohama": "20:27",
        "Shinagawa": "20:39",
        "Tokyo": "20:45"
      },
      "arrivals": {
        "Kokura": "15:57",
        "Shin-Yamaguchi": "16:16",
        "Hiroshima": "16:48",
        "Okayama": "17:27",
        "Shin-Kobe": "18:00",
        "Shin-Osaka": "18:13",
        "Kyoto": "18:29",
        "Nagoya": "19:04",
        "Shin-Yokohama": "20:26",
        "Shinagawa": "20:38"
      },
      "days": "9fef00000002150010000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177011.html"
    },
    {
      "type": "Nozomi",
      "number": 184,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "16:49",
        "Okayama": "17:28",
        "Shin-Kobe": "18:01",
        "Shin-Osaka": "18:15",
        "Kyoto": "18:30",
        "Nagoya": "19:06",
        "Shin-Yokohama": "20:27",
        "Shinagawa": "20:39",
        "Tokyo": "20:45"
      },
      "arrivals": {
        "Okayama": "17:27",
        "Shin-Kobe": "18:00",
        "Shin-Osaka": "18:13",
        "Kyoto": "18:29",
        "Nagoya": "19:04",
        "Shin-Yokohama": "20:26",
        "Shinagawa": "20:38"
      },
      "days": "000000000000000020000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075831.html"
    },
    {
      "type": "Nozomi",
      "number": 440,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:51",
        "Kyoto": "16:06",
        "Nagoya": "16:41",
        "Shin-Yokohama": "18:03",
        "Shinagawa": "18:14",
        "Tokyo": "18:21"
      },
      "arrivals": {
        "Kyoto": "16:04",
        "Nagoya": "16:40",
        "Shin-Yokohama": "18:02",
        "Shinagawa": "18:13"
      },
      "days": "81112cd2a14e9ffab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063041.html"
    },
    {
      "type": "Kodama",
      "number": 840,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:54",
        "Kyoto": "16:10",
        "Maibara": "16:34",
        "Gifu-Hashima": "16:51",
        "Nagoya": "17:08",
        "Mikawa-Anjo": "17:23",
        "Toyohashi": "17:40",
        "Hamamatsu": "17:56",
        "Kakegawa": "18:10",
        "Shizuoka": "18:26",
        "Shin-Fuji": "18:41",
        "Mishima": "18:54",
        "Atami": "19:02",
        "Odawara": "19:14",
        "Shin-Yokohama": "19:30",
        "Shinagawa": "19:41",
        "Tokyo": "19:48"
      },
      "arrivals": {
        "Kyoto": "16:09",
        "Maibara": "16:29",
        "Gifu-Hashima": "16:46",
        "Nagoya": "17:02",
        "Mikawa-Anjo": "17:18",
        "Toyohashi": "17:35",
        "Hamamatsu": "17:52",
        "Kakegawa": "18:07",
        "Shizuoka": "18:23",
        "Shin-Fuji": "18:36",
        "Mishima": "18:50",
        "Atami": "19:01",
        "Odawara": "19:09",
        "Shin-Yokohama": "19:29",
        "Shinagawa": "19:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128771.html"
    },
    {
      "type": "Nozomi",
      "number": 442,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:57",
        "Kyoto": "16:14",
        "Nagoya": "16:49",
        "Shin-Yokohama": "18:07",
        "Shinagawa": "18:18",
        "Tokyo": "18:24"
      },
      "arrivals": {
        "Kyoto": "16:12",
        "Nagoya": "16:48",
        "Shin-Yokohama": "18:06",
        "Shinagawa": "18:17"
      },
      "days": "080004102042010294000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063051.html"
    },
    {
      "type": "Nozomi",
      "number": 46,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "16:00",
        "Kokura": "16:16",
        "Hiroshima": "17:03",
        "Okayama": "17:40",
        "Himeji": "17:59",
        "Shin-Kobe": "18:16",
        "Shin-Osaka": "18:30",
        "Kyoto": "18:45",
        "Nagoya": "19:20",
        "Shin-Yokohama": "20:38",
        "Shinagawa": "20:50",
        "Tokyo": "20:57"
      },
      "arrivals": {
        "Kokura": "16:15",
        "Hiroshima": "17:02",
        "Okayama": "17:39",
        "Himeji": "17:58",
        "Shin-Kobe": "18:15",
        "Shin-Osaka": "18:28",
        "Kyoto": "18:43",
        "Nagoya": "19:18",
        "Shin-Yokohama": "20:37",
        "Shinagawa": "20:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023471.html"
    },
    {
      "type": "Nozomi",
      "number": 264,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:00",
        "Kyoto": "16:16",
        "Nagoya": "16:51",
        "Shin-Yokohama": "18:09",
        "Shinagawa": "18:21",
        "Tokyo": "18:27"
      },
      "arrivals": {
        "Kyoto": "16:15",
        "Nagoya": "16:50",
        "Shin-Yokohama": "18:08",
        "Shinagawa": "18:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128211.html"
    },
    {
      "type": "Nozomi",
      "number": 104,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "17:12",
        "Fukuyama": "17:35",
        "Okayama": "17:52",
        "Shin-Kobe": "18:24",
        "Shin-Osaka": "18:39",
        "Kyoto": "18:54",
        "Nagoya": "19:29",
        "Shin-Yokohama": "20:48",
        "Shinagawa": "21:00",
        "Tokyo": "21:06"
      },
      "arrivals": {
        "Fukuyama": "17:34",
        "Okayama": "17:51",
        "Shin-Kobe": "18:23",
        "Shin-Osaka": "18:37",
        "Kyoto": "18:52",
        "Nagoya": "19:27",
        "Shin-Yokohama": "20:47",
        "Shinagawa": "20:59"
      },
      "days": "f010fbffdfbf7ef57bffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062401.html"
    },
    {
      "type": "Nozomi",
      "number": 104,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "16:06",
        "Kokura": "16:23",
        "Hiroshima": "17:12",
        "Fukuyama": "17:35",
        "Okayama": "17:52",
        "Shin-Kobe": "18:24",
        "Shin-Osaka": "18:39",
        "Kyoto": "18:54",
        "Nagoya": "19:29",
        "Shin-Yokohama": "20:48",
        "Shinagawa": "21:00",
        "Tokyo": "21:06"
      },
      "arrivals": {
        "Kokura": "16:22",
        "Hiroshima": "17:11",
        "Fukuyama": "17:34",
        "Okayama": "17:51",
        "Shin-Kobe": "18:23",
        "Shin-Osaka": "18:37",
        "Kyoto": "18:52",
        "Nagoya": "19:27",
        "Shin-Yokohama": "20:47",
        "Shinagawa": "20:59"
      },
      "days": "0fef04002040810a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075871.html"
    },
    {
      "type": "Nozomi",
      "number": 180,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "16:08",
        "Okayama": "16:46",
        "Shin-Kobe": "17:19",
        "Shin-Osaka": "17:33",
        "Kyoto": "17:48",
        "Nagoya": "18:22",
        "Shin-Yokohama": "19:41",
        "Shinagawa": "19:53",
        "Tokyo": "20:00"
      },
      "arrivals": {
        "Okayama": "16:45",
        "Shin-Kobe": "17:18",
        "Shin-Osaka": "17:31",
        "Kyoto": "17:46",
        "Nagoya": "18:21",
        "Shin-Yokohama": "19:40",
        "Shinagawa": "19:52"
      },
      "days": "0fff04408000010e14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029531.html"
    },
    {
      "type": "Nozomi",
      "number": 444,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:09",
        "Kyoto": "16:24",
        "Nagoya": "17:00",
        "Shin-Yokohama": "18:17",
        "Shinagawa": "18:29",
        "Tokyo": "18:36"
      },
      "arrivals": {
        "Kyoto": "16:23",
        "Nagoya": "16:58",
        "Shin-Yokohama": "18:16",
        "Shinagawa": "18:28"
      },
      "days": "405e04d0a342971ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063061.html"
    },
    {
      "type": "Nozomi",
      "number": 48,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "16:15",
        "Kokura": "16:31",
        "Tokuyama": "16:59",
        "Hiroshima": "17:22",
        "Okayama": "17:58",
        "Shin-Kobe": "18:30",
        "Shin-Osaka": "18:45",
        "Kyoto": "19:01",
        "Nagoya": "19:36",
        "Shin-Yokohama": "20:58",
        "Shinagawa": "21:09",
        "Tokyo": "21:15"
      },
      "arrivals": {
        "Kokura": "16:30",
        "Tokuyama": "16:58",
        "Hiroshima": "17:21",
        "Okayama": "17:57",
        "Shin-Kobe": "18:29",
        "Shin-Osaka": "18:43",
        "Kyoto": "18:59",
        "Nagoya": "19:34",
        "Shin-Yokohama": "20:57",
        "Shinagawa": "21:08"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023421.html"
    },
    {
      "type": "Nozomi",
      "number": 266,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:15",
        "Kyoto": "16:30",
        "Nagoya": "17:06",
        "Shin-Yokohama": "18:27",
        "Shinagawa": "18:39",
        "Tokyo": "18:45"
      },
      "arrivals": {
        "Kyoto": "16:29",
        "Nagoya": "17:04",
        "Shin-Yokohama": "18:26",
        "Shinagawa": "18:38"
      },
      "days": "f800fbfffebd7cf37bffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128291.html"
    },
    {
      "type": "Hikari",
      "number": 658,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:18",
        "Kyoto": "16:33",
        "Maibara": "16:56",
        "Gifu-Hashima": "17:14",
        "Nagoya": "17:25",
        "Odawara": "18:36",
        "Shin-Yokohama": "18:51",
        "Shinagawa": "19:03",
        "Tokyo": "19:09"
      },
      "arrivals": {
        "Kyoto": "16:31",
        "Maibara": "16:51",
        "Gifu-Hashima": "17:09",
        "Nagoya": "17:23",
        "Odawara": "18:33",
        "Shin-Yokohama": "18:50",
        "Shinagawa": "19:02"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027111.html"
    },
    {
      "type": "Nozomi",
      "number": 446,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:21",
        "Kyoto": "16:36",
        "Nagoya": "17:12",
        "Shin-Yokohama": "18:33",
        "Shinagawa": "18:44",
        "Tokyo": "18:51"
      },
      "arrivals": {
        "Kyoto": "16:35",
        "Nagoya": "17:10",
        "Shin-Yokohama": "18:32",
        "Shinagawa": "18:43"
      },
      "days": "b0dfad533d5cfbeefc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063071.html"
    },
    {
      "type": "Nozomi",
      "number": 450,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:33",
        "Kyoto": "16:48",
        "Nagoya": "17:22",
        "Shin-Yokohama": "18:41",
        "Shinagawa": "18:53",
        "Tokyo": "19:00"
      },
      "arrivals": {
        "Kyoto": "16:46",
        "Nagoya": "17:21",
        "Shin-Yokohama": "18:40",
        "Shinagawa": "18:52"
      },
      "days": "000004000040010a80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063091.html"
    },
    {
      "type": "Hikari",
      "number": 718,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "16:36",
        "Aioi": "17:00",
        "Himeji": "17:11",
        "Nishi-Akashi": "17:24",
        "Shin-Kobe": "17:34",
        "Shin-Osaka": "17:48",
        "Kyoto": "18:07",
        "Nagoya": "18:43",
        "Hamamatsu": "19:17",
        "Shizuoka": "19:41",
        "Mishima": "19:58",
        "Shin-Yokohama": "20:25",
        "Shinagawa": "20:36",
        "Tokyo": "20:42"
      },
      "arrivals": {
        "Aioi": "16:51",
        "Himeji": "17:07",
        "Nishi-Akashi": "17:21",
        "Shin-Kobe": "17:33",
        "Shin-Osaka": "17:46",
        "Kyoto": "18:02",
        "Nagoya": "18:42",
        "Hamamatsu": "19:13",
        "Shizuoka": "19:37",
        "Mishima": "19:57",
        "Shin-Yokohama": "20:24",
        "Shinagawa": "20:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128181.html"
    },
    {
      "type": "Nozomi",
      "number": 50,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "16:36",
        "Kokura": "16:52",
        "Shin-Yamaguchi": "17:11",
        "Hiroshima": "17:43",
        "Okayama": "18:20",
        "Shin-Kobe": "18:52",
        "Shin-Osaka": "19:06",
        "Kyoto": "19:21",
        "Nagoya": "19:57",
        "Shin-Yokohama": "21:15",
        "Shinagawa": "21:26",
        "Tokyo": "21:33"
      },
      "arrivals": {
        "Kokura": "16:51",
        "Shin-Yamaguchi": "17:10",
        "Hiroshima": "17:42",
        "Okayama": "18:19",
        "Shin-Kobe": "18:51",
        "Shin-Osaka": "19:04",
        "Kyoto": "19:19",
        "Nagoya": "19:55",
        "Shin-Yokohama": "21:14",
        "Shinagawa": "21:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023411.html"
    },
    {
      "type": "Kodama",
      "number": 838,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "16:38",
        "Mikawa-Anjo": "16:53",
        "Toyohashi": "17:09",
        "Hamamatsu": "17:26",
        "Kakegawa": "17:38",
        "Shizuoka": "17:56",
        "Shin-Fuji": "18:11",
        "Mishima": "18:24",
        "Atami": "18:32",
        "Odawara": "18:44",
        "Shin-Yokohama": "19:00",
        "Shinagawa": "19:11",
        "Tokyo": "19:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "16:48",
        "Toyohashi": "17:05",
        "Hamamatsu": "17:21",
        "Kakegawa": "17:37",
        "Shizuoka": "17:51",
        "Shin-Fuji": "18:06",
        "Mishima": "18:20",
        "Atami": "18:31",
        "Odawara": "18:39",
        "Shin-Yokohama": "18:59",
        "Shinagawa": "19:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128921.html"
    },
    {
      "type": "Nozomi",
      "number": 452,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:39",
        "Kyoto": "16:54",
        "Nagoya": "17:29",
        "Shin-Yokohama": "18:49",
        "Shinagawa": "19:00",
        "Tokyo": "19:06"
      },
      "arrivals": {
        "Kyoto": "16:52",
        "Nagoya": "17:28",
        "Shin-Yokohama": "18:48",
        "Shinagawa": "18:59"
      },
      "days": "00002800c04228b000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063101.html"
    },
    {
      "type": "Nozomi",
      "number": 190,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "16:42",
        "Kokura": "16:58",
        "Tokuyama": "17:27",
        "Hiroshima": "17:49",
        "Okayama": "18:28",
        "Shin-Kobe": "19:01",
        "Shin-Osaka": "19:15",
        "Kyoto": "19:30",
        "Nagoya": "20:05",
        "Shin-Yokohama": "21:25",
        "Shinagawa": "21:36",
        "Tokyo": "21:42"
      },
      "arrivals": {
        "Kokura": "16:57",
        "Tokuyama": "17:26",
        "Hiroshima": "17:48",
        "Okayama": "18:27",
        "Shin-Kobe": "19:00",
        "Shin-Osaka": "19:13",
        "Kyoto": "19:28",
        "Nagoya": "20:03",
        "Shin-Yokohama": "21:24",
        "Shinagawa": "21:35"
      },
      "days": "0fff00000142110c84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177022.html"
    },
    {
      "type": "Nozomi",
      "number": 456,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:51",
        "Kyoto": "17:06",
        "Nagoya": "17:41",
        "Shin-Yokohama": "19:03",
        "Shinagawa": "19:14",
        "Tokyo": "19:21"
      },
      "arrivals": {
        "Kyoto": "17:04",
        "Nagoya": "17:40",
        "Shin-Yokohama": "19:02",
        "Shinagawa": "19:13"
      },
      "days": "f012ffdfbfffbffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063121.html"
    },
    {
      "type": "Kodama",
      "number": 844,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:54",
        "Kyoto": "17:10",
        "Maibara": "17:34",
        "Gifu-Hashima": "17:51",
        "Nagoya": "18:08",
        "Mikawa-Anjo": "18:23",
        "Toyohashi": "18:40",
        "Hamamatsu": "18:56",
        "Kakegawa": "19:10",
        "Shizuoka": "19:26",
        "Shin-Fuji": "19:41",
        "Mishima": "19:54",
        "Atami": "20:02",
        "Odawara": "20:14",
        "Shin-Yokohama": "20:30",
        "Shinagawa": "20:41",
        "Tokyo": "20:48"
      },
      "arrivals": {
        "Kyoto": "17:09",
        "Maibara": "17:29",
        "Gifu-Hashima": "17:46",
        "Nagoya": "18:02",
        "Mikawa-Anjo": "18:18",
        "Toyohashi": "18:35",
        "Hamamatsu": "18:52",
        "Kakegawa": "19:07",
        "Shizuoka": "19:23",
        "Shin-Fuji": "19:36",
        "Mishima": "19:50",
        "Atami": "20:01",
        "Odawara": "20:09",
        "Shin-Yokohama": "20:29",
        "Shinagawa": "20:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128781.html"
    },
    {
      "type": "Nozomi",
      "number": 458,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:57",
        "Kyoto": "17:14",
        "Nagoya": "17:49",
        "Shin-Yokohama": "19:07",
        "Shinagawa": "19:18",
        "Tokyo": "19:24"
      },
      "arrivals": {
        "Kyoto": "17:12",
        "Nagoya": "17:48",
        "Shin-Yokohama": "19:06",
        "Shinagawa": "19:17"
      },
      "days": "000000102042110810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063131.html"
    },
    {
      "type": "Nozomi",
      "number": 52,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "17:00",
        "Kokura": "17:16",
        "Hiroshima": "18:03",
        "Okayama": "18:40",
        "Himeji": "18:59",
        "Shin-Kobe": "19:16",
        "Shin-Osaka": "19:30",
        "Kyoto": "19:45",
        "Nagoya": "20:20",
        "Shin-Yokohama": "21:39",
        "Shinagawa": "21:50",
        "Tokyo": "21:57"
      },
      "arrivals": {
        "Kokura": "17:15",
        "Hiroshima": "18:02",
        "Okayama": "18:39",
        "Himeji": "18:58",
        "Shin-Kobe": "19:15",
        "Shin-Osaka": "19:28",
        "Kyoto": "19:43",
        "Nagoya": "20:19",
        "Shin-Yokohama": "21:38",
        "Shinagawa": "21:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023391.html"
    },
    {
      "type": "Nozomi",
      "number": 268,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:00",
        "Kyoto": "17:16",
        "Nagoya": "17:51",
        "Shin-Yokohama": "19:09",
        "Shinagawa": "19:21",
        "Tokyo": "19:27"
      },
      "arrivals": {
        "Kyoto": "17:15",
        "Nagoya": "17:50",
        "Shin-Yokohama": "19:08",
        "Shinagawa": "19:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128221.html"
    },
    {
      "type": "Nozomi",
      "number": 194,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "17:06",
        "Kokura": "17:23",
        "Hiroshima": "18:12",
        "Fukuyama": "18:35",
        "Okayama": "18:52",
        "Shin-Kobe": "19:24",
        "Shin-Osaka": "19:39",
        "Kyoto": "19:54",
        "Nagoya": "20:29",
        "Shin-Yokohama": "21:49",
        "Shinagawa": "22:00",
        "Tokyo": "22:06"
      },
      "arrivals": {
        "Kokura": "17:22",
        "Hiroshima": "18:11",
        "Fukuyama": "18:34",
        "Okayama": "18:51",
        "Shin-Kobe": "19:23",
        "Shin-Osaka": "19:37",
        "Kyoto": "19:52",
        "Nagoya": "20:27",
        "Shin-Yokohama": "21:48",
        "Shinagawa": "21:59"
      },
      "days": "0fef04500004800ec4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177031.html"
    },
    {
      "type": "Nozomi",
      "number": 186,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "17:08",
        "Okayama": "17:46",
        "Shin-Kobe": "18:19",
        "Shin-Osaka": "18:33",
        "Kyoto": "18:48",
        "Nagoya": "19:23",
        "Shin-Yokohama": "20:42",
        "Shinagawa": "20:53",
        "Tokyo": "21:00"
      },
      "arrivals": {
        "Okayama": "17:45",
        "Shin-Kobe": "18:18",
        "Shin-Osaka": "18:31",
        "Kyoto": "18:46",
        "Nagoya": "19:21",
        "Shin-Yokohama": "20:41",
        "Shinagawa": "20:52"
      },
      "days": "0fef04002040810a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089631.html"
    },
    {
      "type": "Nozomi",
      "number": 460,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:09",
        "Kyoto": "17:24",
        "Nagoya": "18:00",
        "Shin-Yokohama": "19:18",
        "Shinagawa": "19:29",
        "Tokyo": "19:36"
      },
      "arrivals": {
        "Kyoto": "17:23",
        "Nagoya": "17:58",
        "Shin-Yokohama": "19:17",
        "Shinagawa": "19:28"
      },
      "days": "08ce04502142911ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063141.html"
    },
    {
      "type": "Nozomi",
      "number": 54,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "17:15",
        "Kokura": "17:31",
        "Hiroshima": "18:18",
        "Fukuyama": "18:41",
        "Okayama": "18:58",
        "Shin-Kobe": "19:30",
        "Shin-Osaka": "19:45",
        "Kyoto": "20:00",
        "Nagoya": "20:35",
        "Shin-Yokohama": "21:57",
        "Shinagawa": "22:08",
        "Tokyo": "22:15"
      },
      "arrivals": {
        "Kokura": "17:30",
        "Hiroshima": "18:17",
        "Fukuyama": "18:41",
        "Okayama": "18:57",
        "Shin-Kobe": "19:29",
        "Shin-Osaka": "19:43",
        "Kyoto": "19:58",
        "Nagoya": "20:34",
        "Shin-Yokohama": "21:56",
        "Shinagawa": "22:07"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/025661.html"
    },
    {
      "type": "Nozomi",
      "number": 270,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:15",
        "Kyoto": "17:30",
        "Nagoya": "18:06",
        "Shin-Yokohama": "19:27",
        "Shinagawa": "19:39",
        "Tokyo": "19:45"
      },
      "arrivals": {
        "Kyoto": "17:29",
        "Nagoya": "18:04",
        "Shin-Yokohama": "19:26",
        "Shinagawa": "19:38"
      },
      "days": "f800dfffdfbdeeffffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128301.html"
    },
    {
      "type": "Hikari",
      "number": 660,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:18",
        "Kyoto": "17:33",
        "Maibara": "17:56",
        "Gifu-Hashima": "18:14",
        "Nagoya": "18:25",
        "Toyohashi": "18:48",
        "Shin-Yokohama": "19:55",
        "Shinagawa": "20:06",
        "Tokyo": "20:12"
      },
      "arrivals": {
        "Kyoto": "17:31",
        "Maibara": "17:51",
        "Gifu-Hashima": "18:09",
        "Nagoya": "18:23",
        "Toyohashi": "18:44",
        "Shin-Yokohama": "19:54",
        "Shinagawa": "20:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062501.html"
    },
    {
      "type": "Nozomi",
      "number": 462,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:21",
        "Kyoto": "17:36",
        "Nagoya": "18:12",
        "Shin-Yokohama": "19:33",
        "Shinagawa": "19:44",
        "Tokyo": "19:51"
      },
      "arrivals": {
        "Kyoto": "17:35",
        "Nagoya": "18:10",
        "Shin-Yokohama": "19:32",
        "Shinagawa": "19:43"
      },
      "days": "a0df2cd7ad4ebffaf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063151.html"
    },
    {
      "type": "Nozomi",
      "number": 188,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "17:29",
        "Okayama": "18:05",
        "Himeji": "18:26",
        "Shin-Kobe": "18:42",
        "Shin-Osaka": "18:57",
        "Kyoto": "19:13",
        "Nagoya": "19:49",
        "Shin-Yokohama": "21:07",
        "Shinagawa": "21:18",
        "Tokyo": "21:24"
      },
      "arrivals": {
        "Okayama": "18:04",
        "Himeji": "18:25",
        "Shin-Kobe": "18:41",
        "Shin-Osaka": "18:55",
        "Kyoto": "19:11",
        "Nagoya": "19:47",
        "Shin-Yokohama": "21:06",
        "Shinagawa": "21:17"
      },
      "days": "0c0f04100000000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114591.html"
    },
    {
      "type": "Hikari",
      "number": 720,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "17:36",
        "Aioi": "18:00",
        "Himeji": "18:11",
        "Nishi-Akashi": "18:24",
        "Shin-Kobe": "18:34",
        "Shin-Osaka": "18:48",
        "Kyoto": "19:07",
        "Nagoya": "19:43",
        "Hamamatsu": "20:17",
        "Shizuoka": "20:39",
        "Shin-Yokohama": "21:17",
        "Shinagawa": "21:29",
        "Tokyo": "21:36"
      },
      "arrivals": {
        "Aioi": "17:51",
        "Himeji": "18:07",
        "Nishi-Akashi": "18:21",
        "Shin-Kobe": "18:33",
        "Shin-Osaka": "18:46",
        "Kyoto": "19:02",
        "Nagoya": "19:42",
        "Hamamatsu": "20:11",
        "Shizuoka": "20:37",
        "Shin-Yokohama": "21:16",
        "Shinagawa": "21:28"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128191.html"
    },
    {
      "type": "Nozomi",
      "number": 56,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "17:36",
        "Kokura": "17:52",
        "Shin-Yamaguchi": "18:11",
        "Hiroshima": "18:43",
        "Okayama": "19:20",
        "Shin-Kobe": "19:52",
        "Shin-Osaka": "20:06",
        "Kyoto": "20:21",
        "Nagoya": "20:56",
        "Shin-Yokohama": "22:15",
        "Shinagawa": "22:26",
        "Tokyo": "22:33"
      },
      "arrivals": {
        "Kokura": "17:51",
        "Shin-Yamaguchi": "18:10",
        "Hiroshima": "18:42",
        "Okayama": "19:19",
        "Shin-Kobe": "19:51",
        "Shin-Osaka": "20:04",
        "Kyoto": "20:19",
        "Nagoya": "20:55",
        "Shin-Yokohama": "22:14",
        "Shinagawa": "22:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026381.html"
    },
    {
      "type": "Kodama",
      "number": 842,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "17:38",
        "Mikawa-Anjo": "17:53",
        "Toyohashi": "18:09",
        "Hamamatsu": "18:26",
        "Kakegawa": "18:38",
        "Shizuoka": "18:56",
        "Shin-Fuji": "19:11",
        "Mishima": "19:24",
        "Atami": "19:32",
        "Odawara": "19:44",
        "Shin-Yokohama": "20:00",
        "Shinagawa": "20:11",
        "Tokyo": "20:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "17:48",
        "Toyohashi": "18:05",
        "Hamamatsu": "18:21",
        "Kakegawa": "18:37",
        "Shizuoka": "18:51",
        "Shin-Fuji": "19:06",
        "Mishima": "19:20",
        "Atami": "19:31",
        "Odawara": "19:39",
        "Shin-Yokohama": "19:59",
        "Shinagawa": "20:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128931.html"
    },
    {
      "type": "Nozomi",
      "number": 198,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "17:42",
        "Kokura": "17:58",
        "Tokuyama": "18:27",
        "Hiroshima": "18:49",
        "Okayama": "19:28",
        "Shin-Kobe": "20:01",
        "Shin-Osaka": "20:15",
        "Kyoto": "20:30",
        "Nagoya": "21:06",
        "Shin-Yokohama": "22:25",
        "Shinagawa": "22:36",
        "Tokyo": "22:42"
      },
      "arrivals": {
        "Kokura": "17:57",
        "Tokuyama": "18:26",
        "Hiroshima": "18:48",
        "Okayama": "19:27",
        "Shin-Kobe": "20:00",
        "Shin-Osaka": "20:13",
        "Kyoto": "20:28",
        "Nagoya": "21:04",
        "Shin-Yokohama": "22:24",
        "Shinagawa": "22:35"
      },
      "days": "0ecf04008100010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089611.html"
    },
    {
      "type": "Nozomi",
      "number": 470,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:51",
        "Kyoto": "18:06",
        "Nagoya": "18:41",
        "Shin-Yokohama": "20:03",
        "Shinagawa": "20:14",
        "Tokyo": "20:21"
      },
      "arrivals": {
        "Kyoto": "18:04",
        "Nagoya": "18:40",
        "Shin-Yokohama": "20:02",
        "Shinagawa": "20:13"
      },
      "days": "0a0e2c50a346b73fb4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063191.html"
    },
    {
      "type": "Kodama",
      "number": 848,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:54",
        "Kyoto": "18:10",
        "Maibara": "18:34",
        "Gifu-Hashima": "18:51",
        "Nagoya": "19:08",
        "Mikawa-Anjo": "19:23",
        "Toyohashi": "19:41",
        "Hamamatsu": "19:58",
        "Kakegawa": "20:10",
        "Shizuoka": "20:26",
        "Shin-Fuji": "20:41",
        "Mishima": "20:54",
        "Atami": "21:02",
        "Odawara": "21:14",
        "Shin-Yokohama": "21:30",
        "Shinagawa": "21:41",
        "Tokyo": "21:48"
      },
      "arrivals": {
        "Kyoto": "18:09",
        "Maibara": "18:29",
        "Gifu-Hashima": "18:46",
        "Nagoya": "19:02",
        "Mikawa-Anjo": "19:18",
        "Toyohashi": "19:35",
        "Hamamatsu": "19:53",
        "Kakegawa": "20:09",
        "Shizuoka": "20:23",
        "Shin-Fuji": "20:36",
        "Mishima": "20:50",
        "Atami": "21:01",
        "Odawara": "21:09",
        "Shin-Yokohama": "21:29",
        "Shinagawa": "21:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128811.html"
    },
    {
      "type": "Nozomi",
      "number": 472,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:57",
        "Kyoto": "18:14",
        "Nagoya": "18:49",
        "Shin-Yokohama": "20:07",
        "Shinagawa": "20:18",
        "Tokyo": "20:24"
      },
      "arrivals": {
        "Kyoto": "18:12",
        "Nagoya": "18:48",
        "Shin-Yokohama": "20:06",
        "Shinagawa": "20:17"
      },
      "days": "00402040a142171034000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089671.html"
    },
    {
      "type": "Nozomi",
      "number": 272,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:00",
        "Kyoto": "18:16",
        "Nagoya": "18:51",
        "Shin-Yokohama": "20:09",
        "Shinagawa": "20:21",
        "Tokyo": "20:27"
      },
      "arrivals": {
        "Kyoto": "18:15",
        "Nagoya": "18:50",
        "Shin-Yokohama": "20:08",
        "Shinagawa": "20:20"
      },
      "days": "fbffefdfbf7ffffbffefc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128231.html"
    },
    {
      "type": "Nozomi",
      "number": 58,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:03",
        "Kokura": "18:19",
        "Hiroshima": "19:06",
        "Okayama": "19:42",
        "Himeji": "20:02",
        "Shin-Kobe": "20:19",
        "Shin-Osaka": "20:33",
        "Kyoto": "20:47",
        "Nagoya": "21:22",
        "Shin-Yokohama": "22:39",
        "Shinagawa": "22:51",
        "Tokyo": "22:57"
      },
      "arrivals": {
        "Kokura": "18:18",
        "Hiroshima": "19:05",
        "Okayama": "19:41",
        "Himeji": "20:01",
        "Shin-Kobe": "20:18",
        "Shin-Osaka": "20:31",
        "Kyoto": "20:46",
        "Nagoya": "21:21",
        "Shin-Yokohama": "22:38",
        "Shinagawa": "22:50"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026371.html"
    },
    {
      "type": "Nozomi",
      "number": 200,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:06",
        "Kokura": "18:23",
        "Shin-Yamaguchi": "18:42",
        "Hiroshima": "19:14",
        "Okayama": "19:52",
        "Shin-Kobe": "20:24",
        "Shin-Osaka": "20:39",
        "Kyoto": "20:54",
        "Nagoya": "21:29",
        "Shin-Yokohama": "22:46",
        "Shinagawa": "22:57",
        "Tokyo": "23:03"
      },
      "arrivals": {
        "Kokura": "18:22",
        "Shin-Yamaguchi": "18:41",
        "Hiroshima": "19:13",
        "Okayama": "19:51",
        "Shin-Kobe": "20:23",
        "Shin-Osaka": "20:37",
        "Kyoto": "20:52",
        "Nagoya": "21:27",
        "Shin-Yokohama": "22:45",
        "Shinagawa": "22:56"
      },
      "days": "0fee20400042900ed4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114671.html"
    },
    {
      "type": "Nozomi",
      "number": 192,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "18:08",
        "Okayama": "18:46",
        "Shin-Kobe": "19:19",
        "Shin-Osaka": "19:33",
        "Kyoto": "19:48",
        "Nagoya": "20:23",
        "Shin-Yokohama": "21:42",
        "Shinagawa": "21:53",
        "Tokyo": "21:59"
      },
      "arrivals": {
        "Okayama": "18:45",
        "Shin-Kobe": "19:18",
        "Shin-Osaka": "19:31",
        "Kyoto": "19:46",
        "Nagoya": "20:21",
        "Shin-Yokohama": "21:41",
        "Shinagawa": "21:52"
      },
      "days": "0bee0000a002841a10000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176972.html"
    },
    {
      "type": "Nozomi",
      "number": 474,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:09",
        "Kyoto": "18:24",
        "Nagoya": "19:00",
        "Shin-Yokohama": "20:17",
        "Shinagawa": "20:29",
        "Tokyo": "20:36"
      },
      "arrivals": {
        "Kyoto": "18:23",
        "Nagoya": "18:58",
        "Shin-Yokohama": "20:16",
        "Shinagawa": "20:28"
      },
      "days": "000e04008142910ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089651.html"
    },
    {
      "type": "Nozomi",
      "number": 274,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:15",
        "Kyoto": "18:30",
        "Nagoya": "19:06",
        "Shin-Yokohama": "20:27",
        "Shinagawa": "20:39",
        "Tokyo": "20:45"
      },
      "arrivals": {
        "Kyoto": "18:29",
        "Nagoya": "19:04",
        "Shin-Yokohama": "20:26",
        "Shinagawa": "20:38"
      },
      "days": "6010fffffffdeaffcfffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128241.html"
    },
    {
      "type": "Hikari",
      "number": 662,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:18",
        "Kyoto": "18:33",
        "Maibara": "18:56",
        "Gifu-Hashima": "19:15",
        "Nagoya": "19:31",
        "Odawara": "20:39",
        "Shin-Yokohama": "20:54",
        "Shinagawa": "21:06",
        "Tokyo": "21:12"
      },
      "arrivals": {
        "Kyoto": "18:31",
        "Maibara": "18:51",
        "Gifu-Hashima": "19:09",
        "Nagoya": "19:25",
        "Odawara": "20:38",
        "Shin-Yokohama": "20:53",
        "Shinagawa": "21:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027101.html"
    },
    {
      "type": "Nozomi",
      "number": 60,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:18",
        "Kokura": "18:34",
        "Hiroshima": "19:21",
        "Fukuyama": "19:44",
        "Okayama": "20:01",
        "Shin-Kobe": "20:34",
        "Shin-Osaka": "20:48",
        "Kyoto": "21:02",
        "Nagoya": "21:37",
        "Shin-Yokohama": "22:54",
        "Shinagawa": "23:06",
        "Tokyo": "23:12"
      },
      "arrivals": {
        "Kokura": "18:33",
        "Hiroshima": "19:20",
        "Fukuyama": "19:44",
        "Okayama": "20:00",
        "Shin-Kobe": "20:33",
        "Shin-Osaka": "20:46",
        "Kyoto": "21:01",
        "Nagoya": "21:35",
        "Shin-Yokohama": "22:53",
        "Shinagawa": "23:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029511.html"
    },
    {
      "type": "Nozomi",
      "number": 476,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:21",
        "Kyoto": "18:36",
        "Nagoya": "19:12",
        "Shin-Yokohama": "20:33",
        "Shinagawa": "20:44",
        "Tokyo": "20:51"
      },
      "arrivals": {
        "Kyoto": "18:35",
        "Nagoya": "19:10",
        "Shin-Yokohama": "20:32",
        "Shinagawa": "20:43"
      },
      "days": "f0de3dd3bf4efffbf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089681.html"
    },
    {
      "type": "Nozomi",
      "number": 478,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:24",
        "Kyoto": "18:39",
        "Nagoya": "19:14",
        "Shin-Yokohama": "20:35",
        "Shinagawa": "20:47",
        "Tokyo": "20:54"
      },
      "arrivals": {
        "Kyoto": "18:37",
        "Nagoya": "19:12",
        "Shin-Yokohama": "20:34",
        "Shinagawa": "20:46"
      },
      "days": "080e00000000110890000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089661.html"
    },
    {
      "type": "Nozomi",
      "number": 196,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "18:29",
        "Okayama": "19:06",
        "Himeji": "19:26",
        "Shin-Kobe": "19:42",
        "Shin-Osaka": "20:00",
        "Kyoto": "20:15",
        "Nagoya": "20:50",
        "Shin-Yokohama": "22:07",
        "Shinagawa": "22:18",
        "Tokyo": "22:24"
      },
      "arrivals": {
        "Okayama": "19:05",
        "Himeji": "19:25",
        "Shin-Kobe": "19:41",
        "Shin-Osaka": "19:56",
        "Kyoto": "20:13",
        "Nagoya": "20:48",
        "Shin-Yokohama": "22:06",
        "Shinagawa": "22:17"
      },
      "days": "0bce20000040110200000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089641.html"
    },
    {
      "type": "Nozomi",
      "number": 202,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:30",
        "Kokura": "18:46",
        "Tokuyama": "19:14",
        "Hiroshima": "19:36",
        "Okayama": "20:13",
        "Shin-Kobe": "20:45",
        "Shin-Osaka": "21:00",
        "Kyoto": "21:15",
        "Nagoya": "21:50",
        "Shin-Yokohama": "23:09",
        "Shinagawa": "23:21",
        "Tokyo": "23:27"
      },
      "arrivals": {
        "Kokura": "18:45",
        "Tokuyama": "19:13",
        "Hiroshima": "19:35",
        "Okayama": "20:12",
        "Shin-Kobe": "20:44",
        "Shin-Osaka": "20:58",
        "Kyoto": "21:13",
        "Nagoya": "21:48",
        "Shin-Yokohama": "23:08",
        "Shinagawa": "23:20"
      },
      "days": "07ee00100000010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114681.html"
    },
    {
      "type": "Nozomi",
      "number": 202,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "19:36",
        "Okayama": "20:13",
        "Shin-Kobe": "20:45",
        "Shin-Osaka": "21:00",
        "Kyoto": "21:15",
        "Nagoya": "21:50",
        "Shin-Yokohama": "23:09",
        "Shinagawa": "23:21",
        "Tokyo": "23:27"
      },
      "arrivals": {
        "Okayama": "20:12",
        "Shin-Kobe": "20:44",
        "Shin-Osaka": "20:58",
        "Kyoto": "21:13",
        "Nagoya": "21:48",
        "Shin-Yokohama": "23:08",
        "Shinagawa": "23:20"
      },
      "days": "080000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114741.html"
    },
    {
      "type": "Hikari",
      "number": 722,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "18:36",
        "Aioi": "19:00",
        "Himeji": "19:11",
        "Nishi-Akashi": "19:24",
        "Shin-Kobe": "19:34",
        "Shin-Osaka": "19:48",
        "Kyoto": "20:03",
        "Nagoya": "20:40",
        "Toyohashi": "21:02",
        "Shizuoka": "21:31",
        "Shin-Yokohama": "22:09",
        "Shinagawa": "22:21",
        "Tokyo": "22:27"
      },
      "arrivals": {
        "Aioi": "18:51",
        "Himeji": "19:07",
        "Nishi-Akashi": "19:21",
        "Shin-Kobe": "19:33",
        "Shin-Osaka": "19:46",
        "Kyoto": "20:02",
        "Nagoya": "20:38",
        "Toyohashi": "20:59",
        "Shizuoka": "21:29",
        "Shin-Yokohama": "22:08",
        "Shinagawa": "22:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128201.html"
    },
    {
      "type": "Nozomi",
      "number": 62,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:36",
        "Kokura": "18:52",
        "Shin-Yamaguchi": "19:11",
        "Hiroshima": "19:43",
        "Okayama": "20:20",
        "Shin-Kobe": "20:52",
        "Shin-Osaka": "21:06",
        "Kyoto": "21:21",
        "Nagoya": "21:56",
        "Shin-Yokohama": "23:15",
        "Shinagawa": "23:26",
        "Tokyo": "23:32"
      },
      "arrivals": {
        "Kokura": "18:51",
        "Shin-Yamaguchi": "19:10",
        "Hiroshima": "19:42",
        "Okayama": "20:19",
        "Shin-Kobe": "20:51",
        "Shin-Osaka": "21:04",
        "Kyoto": "21:19",
        "Nagoya": "21:55",
        "Shin-Yokohama": "23:14",
        "Shinagawa": "23:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029501.html"
    },
    {
      "type": "Kodama",
      "number": 846,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "18:38",
        "Mikawa-Anjo": "18:53",
        "Toyohashi": "19:09",
        "Hamamatsu": "19:26",
        "Kakegawa": "19:38",
        "Shizuoka": "19:56",
        "Shin-Fuji": "20:13",
        "Mishima": "20:27",
        "Atami": "20:35",
        "Odawara": "20:45",
        "Shin-Yokohama": "21:00",
        "Shinagawa": "21:12",
        "Tokyo": "21:18"
      },
      "arrivals": {
        "Mikawa-Anjo": "18:48",
        "Toyohashi": "19:05",
        "Hamamatsu": "19:21",
        "Kakegawa": "19:37",
        "Shizuoka": "19:51",
        "Shin-Fuji": "20:07",
        "Mishima": "20:22",
        "Atami": "20:34",
        "Odawara": "20:42",
        "Shin-Yokohama": "20:59",
        "Shinagawa": "21:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128941.html"
    },
    {
      "type": "Nozomi",
      "number": 204,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "18:42",
        "Kokura": "18:58",
        "Hiroshima": "19:46",
        "Fukuyama": "20:10",
        "Okayama": "20:28",
        "Shin-Kobe": "21:01",
        "Shin-Osaka": "21:15",
        "Kyoto": "21:30",
        "Nagoya": "22:06",
        "Shin-Yokohama": "23:22",
        "Shinagawa": "23:33",
        "Tokyo": "23:39"
      },
      "arrivals": {
        "Kokura": "18:57",
        "Hiroshima": "19:45",
        "Fukuyama": "20:09",
        "Okayama": "20:27",
        "Shin-Kobe": "21:00",
        "Shin-Osaka": "21:13",
        "Kyoto": "21:29",
        "Nagoya": "22:05",
        "Shin-Yokohama": "23:21",
        "Shinagawa": "23:32"
      },
      "days": "0fee04100000010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177041.html"
    },
    {
      "type": "Nozomi",
      "number": 482,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:51",
        "Kyoto": "19:06",
        "Nagoya": "19:41",
        "Shin-Yokohama": "21:03",
        "Shinagawa": "21:14",
        "Tokyo": "21:21"
      },
      "arrivals": {
        "Kyoto": "19:04",
        "Nagoya": "19:39",
        "Shin-Yokohama": "21:02",
        "Shinagawa": "21:13"
      },
      "days": "000e00000000010810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089701.html"
    },
    {
      "type": "Kodama",
      "number": 852,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:54",
        "Kyoto": "19:10",
        "Maibara": "19:33",
        "Gifu-Hashima": "19:51",
        "Nagoya": "20:07",
        "Mikawa-Anjo": "20:24",
        "Toyohashi": "20:40",
        "Hamamatsu": "20:54",
        "Kakegawa": "21:08",
        "Shizuoka": "21:26",
        "Shin-Fuji": "21:41",
        "Mishima": "21:54",
        "Atami": "22:02",
        "Odawara": "22:14",
        "Shin-Yokohama": "22:30",
        "Shinagawa": "22:41",
        "Tokyo": "22:48"
      },
      "arrivals": {
        "Kyoto": "19:09",
        "Maibara": "19:29",
        "Gifu-Hashima": "19:46",
        "Nagoya": "20:01",
        "Mikawa-Anjo": "20:17",
        "Toyohashi": "20:36",
        "Hamamatsu": "20:52",
        "Kakegawa": "21:05",
        "Shizuoka": "21:21",
        "Shin-Fuji": "21:36",
        "Mishima": "21:50",
        "Atami": "22:01",
        "Odawara": "22:09",
        "Shin-Yokohama": "22:29",
        "Shinagawa": "22:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128791.html"
    },
    {
      "type": "Nozomi",
      "number": 484,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:57",
        "Kyoto": "19:13",
        "Nagoya": "19:49",
        "Shin-Yokohama": "21:07",
        "Shinagawa": "21:18",
        "Tokyo": "21:24"
      },
      "arrivals": {
        "Kyoto": "19:11",
        "Nagoya": "19:47",
        "Shin-Yokohama": "21:06",
        "Shinagawa": "21:17"
      },
      "days": "001028c0834fbfb3b4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102821.html"
    },
    {
      "type": "Nozomi",
      "number": 64,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "19:00",
        "Kokura": "19:16",
        "Hiroshima": "20:02",
        "Okayama": "20:37",
        "Shin-Kobe": "21:09",
        "Shin-Osaka": "21:24",
        "Kyoto": "21:38",
        "Nagoya": "22:12",
        "Shin-Yokohama": "23:28",
        "Shinagawa": "23:39",
        "Tokyo": "23:45"
      },
      "arrivals": {
        "Kokura": "19:15",
        "Hiroshima": "20:01",
        "Okayama": "20:36",
        "Shin-Kobe": "21:08",
        "Shin-Osaka": "21:21",
        "Kyoto": "21:37",
        "Nagoya": "22:11",
        "Shin-Yokohama": "23:27",
        "Shinagawa": "23:38"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029491.html"
    },
    {
      "type": "Nozomi",
      "number": 276,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:00",
        "Kyoto": "19:16",
        "Nagoya": "19:51",
        "Shin-Yokohama": "21:09",
        "Shinagawa": "21:21",
        "Tokyo": "21:27"
      },
      "arrivals": {
        "Kyoto": "19:14",
        "Nagoya": "19:50",
        "Shin-Yokohama": "21:08",
        "Shinagawa": "21:20"
      },
      "days": "fbffefdfbf7effffffefc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128251.html"
    },
    {
      "type": "Nozomi",
      "number": 278,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:15",
        "Kyoto": "19:30",
        "Nagoya": "20:05",
        "Shin-Yokohama": "21:25",
        "Shinagawa": "21:36",
        "Tokyo": "21:42"
      },
      "arrivals": {
        "Kyoto": "19:28",
        "Nagoya": "20:03",
        "Shin-Yokohama": "21:24",
        "Shinagawa": "21:35"
      },
      "days": "f000fffffebdeef37bffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128311.html"
    },
    {
      "type": "Nozomi",
      "number": 486,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:18",
        "Kyoto": "19:33",
        "Nagoya": "20:09",
        "Shin-Yokohama": "21:27",
        "Shinagawa": "21:39",
        "Tokyo": "21:45"
      },
      "arrivals": {
        "Kyoto": "19:31",
        "Nagoya": "20:07",
        "Shin-Yokohama": "21:26",
        "Shinagawa": "21:38"
      },
      "days": "000e344081021308b4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102831.html"
    },
    {
      "type": "Hikari",
      "number": 664,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:21",
        "Kyoto": "19:36",
        "Maibara": "19:57",
        "Gifu-Hashima": "20:15",
        "Nagoya": "20:31",
        "Hamamatsu": "21:04",
        "Shin-Yokohama": "22:00",
        "Shinagawa": "22:12",
        "Tokyo": "22:18"
      },
      "arrivals": {
        "Kyoto": "19:34",
        "Maibara": "19:54",
        "Gifu-Hashima": "20:09",
        "Nagoya": "20:25",
        "Hamamatsu": "20:58",
        "Shin-Yokohama": "21:59",
        "Shinagawa": "22:11"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062511.html"
    },
    {
      "type": "Nozomi",
      "number": 488,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:24",
        "Kyoto": "19:39",
        "Nagoya": "20:14",
        "Shin-Yokohama": "21:33",
        "Shinagawa": "21:44",
        "Tokyo": "21:51"
      },
      "arrivals": {
        "Kyoto": "19:37",
        "Nagoya": "20:13",
        "Shin-Yokohama": "21:32",
        "Shinagawa": "21:43"
      },
      "days": "004e2c508142b71eb4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102851.html"
    },
    {
      "type": "Nozomi",
      "number": 490,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:33",
        "Kyoto": "19:48",
        "Nagoya": "20:23",
        "Shin-Yokohama": "21:42",
        "Shinagawa": "21:53",
        "Tokyo": "21:59"
      },
      "arrivals": {
        "Kyoto": "19:46",
        "Nagoya": "20:21",
        "Shin-Yokohama": "21:41",
        "Shinagawa": "21:52"
      },
      "days": "000004400000110080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177231.html"
    },
    {
      "type": "Kodama",
      "number": 850,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "19:38",
        "Mikawa-Anjo": "19:52",
        "Toyohashi": "20:09",
        "Hamamatsu": "20:23",
        "Kakegawa": "20:34",
        "Shizuoka": "20:52",
        "Shin-Fuji": "21:05",
        "Mishima": "21:18",
        "Atami": "21:26",
        "Odawara": "21:38",
        "Shin-Yokohama": "21:54",
        "Shinagawa": "22:06",
        "Tokyo": "22:12"
      },
      "arrivals": {
        "Mikawa-Anjo": "19:48",
        "Toyohashi": "20:04",
        "Hamamatsu": "20:21",
        "Kakegawa": "20:33",
        "Shizuoka": "20:47",
        "Shin-Fuji": "21:02",
        "Mishima": "21:13",
        "Atami": "21:25",
        "Odawara": "21:33",
        "Shin-Yokohama": "21:53",
        "Shinagawa": "22:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128951.html"
    },
    {
      "type": "Nozomi",
      "number": 492,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:39",
        "Kyoto": "19:54",
        "Nagoya": "20:29",
        "Shin-Yokohama": "21:49",
        "Shinagawa": "22:00",
        "Tokyo": "22:06"
      },
      "arrivals": {
        "Kyoto": "19:52",
        "Nagoya": "20:27",
        "Shin-Yokohama": "21:48",
        "Shinagawa": "21:59"
      },
      "days": "000020002042130010000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177241.html"
    },
    {
      "type": "Nozomi",
      "number": 496,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:54",
        "Kyoto": "20:09",
        "Nagoya": "20:44",
        "Shin-Yokohama": "22:03",
        "Shinagawa": "22:15",
        "Tokyo": "22:21"
      },
      "arrivals": {
        "Kyoto": "20:07",
        "Nagoya": "20:42",
        "Shin-Yokohama": "22:02",
        "Shinagawa": "22:14"
      },
      "days": "0b1e7c50a142bfbfbc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177171.html"
    },
    {
      "type": "Nozomi",
      "number": 280,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:00",
        "Kyoto": "20:15",
        "Nagoya": "20:50",
        "Shin-Yokohama": "22:07",
        "Shinagawa": "22:18",
        "Tokyo": "22:24"
      },
      "arrivals": {
        "Kyoto": "20:13",
        "Nagoya": "20:48",
        "Shin-Yokohama": "22:06",
        "Shinagawa": "22:17"
      },
      "days": "f431dfffffbfeefdffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128261.html"
    },
    {
      "type": "Nozomi",
      "number": 498,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:09",
        "Kyoto": "20:24",
        "Nagoya": "20:59",
        "Shin-Yokohama": "22:17",
        "Shinagawa": "22:29",
        "Tokyo": "22:36"
      },
      "arrivals": {
        "Kyoto": "20:22",
        "Nagoya": "20:57",
        "Shin-Yokohama": "22:16",
        "Shinagawa": "22:28"
      },
      "days": "034e04000000010a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177091.html"
    },
    {
      "type": "Nozomi",
      "number": 282,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:15",
        "Kyoto": "20:30",
        "Nagoya": "21:06",
        "Shin-Yokohama": "22:25",
        "Shinagawa": "22:36",
        "Tokyo": "22:42"
      },
      "arrivals": {
        "Kyoto": "20:28",
        "Nagoya": "21:04",
        "Shin-Yokohama": "22:24",
        "Shinagawa": "22:35"
      },
      "days": "f130fbff7efffef7ffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128271.html"
    },
    {
      "type": "Nozomi",
      "number": 500,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:18",
        "Kyoto": "20:33",
        "Nagoya": "21:08",
        "Shin-Yokohama": "22:27",
        "Shinagawa": "22:39",
        "Tokyo": "22:45"
      },
      "arrivals": {
        "Kyoto": "20:31",
        "Nagoya": "21:07",
        "Shin-Yokohama": "22:26",
        "Shinagawa": "22:38"
      },
      "days": "000e04000000010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177181.html"
    },
    {
      "type": "Hikari",
      "number": 666,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:21",
        "Kyoto": "20:36",
        "Maibara": "21:00",
        "Nagoya": "21:24",
        "Shizuoka": "22:11",
        "Shin-Yokohama": "22:48",
        "Shinagawa": "23:00",
        "Tokyo": "23:06"
      },
      "arrivals": {
        "Kyoto": "20:34",
        "Maibara": "20:54",
        "Nagoya": "21:18",
        "Shizuoka": "22:07",
        "Shin-Yokohama": "22:47",
        "Shinagawa": "22:59"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027091.html"
    },
    {
      "type": "Nozomi",
      "number": 504,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:27",
        "Kyoto": "20:42",
        "Nagoya": "21:17",
        "Shin-Yokohama": "22:36",
        "Shinagawa": "22:48",
        "Tokyo": "22:54"
      },
      "arrivals": {
        "Kyoto": "20:40",
        "Nagoya": "21:15",
        "Shin-Yokohama": "22:35",
        "Shinagawa": "22:47"
      },
      "days": "03ce2c10a142970ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177191.html"
    },
    {
      "type": "Nozomi",
      "number": 506,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:39",
        "Kyoto": "20:54",
        "Nagoya": "21:29",
        "Shin-Yokohama": "22:46",
        "Shinagawa": "22:57",
        "Tokyo": "23:03"
      },
      "arrivals": {
        "Kyoto": "20:52",
        "Nagoya": "21:27",
        "Shin-Yokohama": "22:45",
        "Shinagawa": "22:56"
      },
      "days": "00110c10e100070000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177261.html"
    },
    {
      "type": "Hikari",
      "number": 668,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:45",
        "Kyoto": "20:59",
        "Nagoya": "21:39",
        "Hamamatsu": "22:07",
        "Shizuoka": "22:29",
        "Odawara": "22:56",
        "Shin-Yokohama": "23:12",
        "Shinagawa": "23:23",
        "Tokyo": "23:29"
      },
      "arrivals": {
        "Kyoto": "20:58",
        "Nagoya": "21:33",
        "Hamamatsu": "22:06",
        "Shizuoka": "22:26",
        "Odawara": "22:53",
        "Shin-Yokohama": "23:11",
        "Shinagawa": "23:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062521.html"
    },
    {
      "type": "Kodama",
      "number": 854,
      "direction": "east",
      "originStation": "Nagoya",
      "destination": "Tokyo",
      "times": {
        "Nagoya": "20:46",
        "Mikawa-Anjo": "20:59",
        "Toyohashi": "21:18",
        "Hamamatsu": "21:35",
        "Kakegawa": "21:48",
        "Shizuoka": "22:04",
        "Shin-Fuji": "22:21",
        "Mishima": "22:33",
        "Atami": "22:41",
        "Odawara": "22:50",
        "Shin-Yokohama": "23:06",
        "Shinagawa": "23:18",
        "Tokyo": "23:24"
      },
      "arrivals": {
        "Mikawa-Anjo": "20:56",
        "Toyohashi": "21:11",
        "Hamamatsu": "21:30",
        "Kakegawa": "21:45",
        "Shizuoka": "22:01",
        "Shin-Fuji": "22:14",
        "Mishima": "22:30",
        "Atami": "22:40",
        "Odawara": "22:48",
        "Shin-Yokohama": "23:05",
        "Shinagawa": "23:17"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128961.html"
    },
    {
      "type": "Nozomi",
      "number": 508,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:57",
        "Kyoto": "21:12",
        "Nagoya": "21:47",
        "Shin-Yokohama": "23:04",
        "Shinagawa": "23:15",
        "Tokyo": "23:21"
      },
      "arrivals": {
        "Kyoto": "21:10",
        "Nagoya": "21:45",
        "Shin-Yokohama": "23:03",
        "Shinagawa": "23:14"
      },
      "days": "030e04102042930a94000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177201.html"
    },
    {
      "type": "Nozomi",
      "number": 510,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "21:00",
        "Kyoto": "21:15",
        "Nagoya": "21:50",
        "Shin-Yokohama": "23:09",
        "Shinagawa": "23:21",
        "Tokyo": "23:27"
      },
      "arrivals": {
        "Kyoto": "21:13",
        "Nagoya": "21:48",
        "Shin-Yokohama": "23:08",
        "Shinagawa": "23:20"
      },
      "days": "d0117ce7f7cfbef7bc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177271.html"
    },
    {
      "type": "Nozomi",
      "number": 512,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "21:09",
        "Kyoto": "21:24",
        "Nagoya": "21:59",
        "Shin-Yokohama": "23:18",
        "Shinagawa": "23:29",
        "Tokyo": "23:36"
      },
      "arrivals": {
        "Kyoto": "21:22",
        "Nagoya": "21:57",
        "Shin-Yokohama": "23:17",
        "Shinagawa": "23:28"
      },
      "days": "000e0c102040010804000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177211.html"
    },
    {
      "type": "Nozomi",
      "number": 514,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "21:15",
        "Kyoto": "21:30",
        "Nagoya": "22:06",
        "Shin-Yokohama": "23:22",
        "Shinagawa": "23:33",
        "Tokyo": "23:39"
      },
      "arrivals": {
        "Kyoto": "21:29",
        "Nagoya": "22:05",
        "Shin-Yokohama": "23:21",
        "Shinagawa": "23:32"
      },
      "days": "10115860f1c39e02bc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177281.html"
    },
    {
      "type": "Nozomi",
      "number": 516,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "21:30",
        "Kyoto": "21:44",
        "Nagoya": "22:18",
        "Shin-Yokohama": "23:34",
        "Shinagawa": "23:45",
        "Tokyo": "23:51"
      },
      "arrivals": {
        "Kyoto": "21:43",
        "Nagoya": "22:17",
        "Shin-Yokohama": "23:33",
        "Shinagawa": "23:44"
      },
      "days": "000e00002000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177221.html"
    },
    {
      "type": "Hikari",
      "number": 733,
      "direction": "west",
      "originStation": "Shin-Yokohama",
      "destination": "Hiroshima",
      "times": {
        "Shin-Yokohama": "06:00",
        "Odawara": "06:17",
        "Shizuoka": "06:42",
        "Nagoya": "07:26",
        "Kyoto": "08:01",
        "Shin-Osaka": "08:15",
        "Shin-Kobe": "08:28",
        "Nishi-Akashi": "08:39",
        "Himeji": "08:52",
        "Okayama": "09:14",
        "Fukuyama": "09:31",
        "Hiroshima": "09:56"
      },
      "arrivals": {
        "Odawara": "06:14",
        "Shizuoka": "06:41",
        "Nagoya": "07:25",
        "Kyoto": "08:00",
        "Shin-Osaka": "08:13",
        "Shin-Kobe": "08:27",
        "Nishi-Akashi": "08:36",
        "Himeji": "08:49",
        "Okayama": "09:13",
        "Fukuyama": "09:30"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128081.html"
    },
    {
      "type": "Nozomi",
      "number": 1,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:00",
        "Shinagawa": "06:07",
        "Shin-Yokohama": "06:18",
        "Nagoya": "07:35",
        "Kyoto": "08:09",
        "Shin-Osaka": "08:24",
        "Shin-Kobe": "08:37",
        "Okayama": "09:10",
        "Fukuyama": "09:26",
        "Hiroshima": "09:50",
        "Kokura": "10:36",
        "Hakata": "10:52"
      },
      "arrivals": {
        "Shinagawa": "06:06",
        "Shin-Yokohama": "06:17",
        "Nagoya": "07:34",
        "Kyoto": "08:08",
        "Shin-Osaka": "08:22",
        "Shin-Kobe": "08:36",
        "Okayama": "09:09",
        "Fukuyama": "09:26",
        "Hiroshima": "09:49",
        "Kokura": "10:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/008031.html"
    },
    {
      "type": "Nozomi",
      "number": 99,
      "direction": "west",
      "originStation": "Shinagawa",
      "destination": "Hakata",
      "times": {
        "Shinagawa": "06:00",
        "Shin-Yokohama": "06:11",
        "Nagoya": "07:28",
        "Kyoto": "08:03",
        "Shin-Osaka": "08:18",
        "Shin-Kobe": "08:32",
        "Okayama": "09:04",
        "Hiroshima": "09:40",
        "Tokuyama": "10:02",
        "Kokura": "10:31",
        "Hakata": "10:46"
      },
      "arrivals": {
        "Shin-Yokohama": "06:10",
        "Nagoya": "07:27",
        "Kyoto": "08:02",
        "Shin-Osaka": "08:16",
        "Shin-Kobe": "08:31",
        "Okayama": "09:03",
        "Hiroshima": "09:39",
        "Tokuyama": "10:01",
        "Kokura": "10:30"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089181.html"
    },
    {
      "type": "Nozomi",
      "number": 547,
      "direction": "west",
      "originStation": "Shin-Yokohama",
      "destination": "Shin-Osaka",
      "times": {
        "Shin-Yokohama": "06:03",
        "Nagoya": "07:19",
        "Kyoto": "07:53",
        "Shin-Osaka": "08:06"
      },
      "arrivals": {
        "Nagoya": "07:18",
        "Kyoto": "07:52"
      },
      "days": "800002204081028048000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176881.html"
    },
    {
      "type": "Nozomi",
      "number": 111,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:06",
        "Shinagawa": "06:13",
        "Shin-Yokohama": "06:24",
        "Nagoya": "07:41",
        "Kyoto": "08:17",
        "Shin-Osaka": "08:32",
        "Shin-Kobe": "08:45",
        "Himeji": "09:01",
        "Okayama": "09:22",
        "Hiroshima": "09:59",
        "Kokura": "10:47",
        "Hakata": "11:03"
      },
      "arrivals": {
        "Shinagawa": "06:12",
        "Shin-Yokohama": "06:23",
        "Nagoya": "07:40",
        "Kyoto": "08:15",
        "Shin-Osaka": "08:30",
        "Shin-Kobe": "08:44",
        "Himeji": "09:00",
        "Okayama": "09:21",
        "Hiroshima": "09:58",
        "Kokura": "10:46"
      },
      "days": "07ef00204001000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089321.html"
    },
    {
      "type": "Nozomi",
      "number": 301,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:06",
        "Shinagawa": "06:13",
        "Shin-Yokohama": "06:24",
        "Nagoya": "07:41",
        "Kyoto": "08:17",
        "Shin-Osaka": "08:30"
      },
      "arrivals": {
        "Shinagawa": "06:12",
        "Shin-Yokohama": "06:23",
        "Nagoya": "07:40",
        "Kyoto": "08:15"
      },
      "days": "0000000000000a0280000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021471.html"
    },
    {
      "type": "Nozomi",
      "number": 3,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:15",
        "Shinagawa": "06:22",
        "Shin-Yokohama": "06:33",
        "Nagoya": "07:51",
        "Kyoto": "08:26",
        "Shin-Osaka": "08:41",
        "Shin-Kobe": "08:54",
        "Okayama": "09:26",
        "Hiroshima": "10:03",
        "Shin-Yamaguchi": "10:34",
        "Kokura": "10:54",
        "Hakata": "11:09"
      },
      "arrivals": {
        "Shinagawa": "06:21",
        "Shin-Yokohama": "06:32",
        "Nagoya": "07:50",
        "Kyoto": "08:24",
        "Shin-Osaka": "08:39",
        "Shin-Kobe": "08:53",
        "Okayama": "09:25",
        "Hiroshima": "10:02",
        "Shin-Yamaguchi": "10:33",
        "Kokura": "10:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/010/011051.html"
    },
    {
      "type": "Hikari",
      "number": 631,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:21",
        "Shinagawa": "06:28",
        "Shin-Yokohama": "06:39",
        "Odawara": "06:56",
        "Toyohashi": "07:49",
        "Nagoya": "08:13",
        "Gifu-Hashima": "08:30",
        "Maibara": "08:48",
        "Kyoto": "09:08",
        "Shin-Osaka": "09:21"
      },
      "arrivals": {
        "Shinagawa": "06:27",
        "Shin-Yokohama": "06:38",
        "Odawara": "06:54",
        "Toyohashi": "07:48",
        "Nagoya": "08:08",
        "Gifu-Hashima": "08:24",
        "Maibara": "08:42",
        "Kyoto": "09:06"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062141.html"
    },
    {
      "type": "Nozomi",
      "number": 113,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:24",
        "Shinagawa": "06:31",
        "Shin-Yokohama": "06:42",
        "Nagoya": "08:00",
        "Kyoto": "08:34",
        "Shin-Osaka": "08:50",
        "Shin-Kobe": "09:03",
        "Okayama": "09:35",
        "Hiroshima": "10:14",
        "Shin-Yamaguchi": "10:46",
        "Kokura": "11:05",
        "Hakata": "11:21"
      },
      "arrivals": {
        "Shinagawa": "06:30",
        "Shin-Yokohama": "06:41",
        "Nagoya": "07:58",
        "Kyoto": "08:33",
        "Shin-Osaka": "08:48",
        "Shin-Kobe": "09:02",
        "Okayama": "09:34",
        "Hiroshima": "10:13",
        "Shin-Yamaguchi": "10:45",
        "Kokura": "11:04"
      },
      "days": "02ef000000000a0480000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176671.html"
    },
    {
      "type": "Nozomi",
      "number": 113,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "06:24",
        "Shinagawa": "06:31",
        "Shin-Yokohama": "06:42",
        "Nagoya": "08:00",
        "Kyoto": "08:34",
        "Shin-Osaka": "08:50",
        "Shin-Kobe": "09:03",
        "Okayama": "09:35",
        "Hiroshima": "10:13"
      },
      "arrivals": {
        "Shinagawa": "06:30",
        "Shin-Yokohama": "06:41",
        "Nagoya": "07:58",
        "Kyoto": "08:33",
        "Shin-Osaka": "08:48",
        "Shin-Kobe": "09:02",
        "Okayama": "09:34"
      },
      "days": "050000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089331.html"
    },
    {
      "type": "Nozomi",
      "number": 307,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:24",
        "Shinagawa": "06:31",
        "Shin-Yokohama": "06:42",
        "Nagoya": "08:00",
        "Kyoto": "08:34",
        "Shin-Osaka": "08:48"
      },
      "arrivals": {
        "Shinagawa": "06:30",
        "Shin-Yokohama": "06:41",
        "Nagoya": "07:58",
        "Kyoto": "08:33"
      },
      "days": "80001008100055ba60000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021501.html"
    },
    {
      "type": "Kodama",
      "number": 801,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "06:30",
        "Shinagawa": "06:37",
        "Shin-Yokohama": "06:48",
        "Odawara": "07:05",
        "Atami": "07:14",
        "Mishima": "07:26",
        "Shin-Fuji": "07:39",
        "Shizuoka": "07:52",
        "Kakegawa": "08:08",
        "Hamamatsu": "08:23",
        "Toyohashi": "08:39",
        "Mikawa-Anjo": "08:56",
        "Nagoya": "09:06"
      },
      "arrivals": {
        "Shinagawa": "06:36",
        "Shin-Yokohama": "06:47",
        "Odawara": "07:03",
        "Atami": "07:13",
        "Mishima": "07:20",
        "Shin-Fuji": "07:34",
        "Shizuoka": "07:49",
        "Kakegawa": "08:05",
        "Hamamatsu": "08:18",
        "Toyohashi": "08:35",
        "Mikawa-Anjo": "08:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128331.html"
    },
    {
      "type": "Nozomi",
      "number": 5,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:33",
        "Shinagawa": "06:40",
        "Shin-Yokohama": "06:51",
        "Nagoya": "08:12",
        "Kyoto": "08:47",
        "Shin-Osaka": "09:02",
        "Shin-Kobe": "09:15",
        "Okayama": "09:47",
        "Fukuyama": "10:04",
        "Hiroshima": "10:28",
        "Kokura": "11:14",
        "Hakata": "11:30"
      },
      "arrivals": {
        "Shinagawa": "06:39",
        "Shin-Yokohama": "06:50",
        "Nagoya": "08:10",
        "Kyoto": "08:45",
        "Shin-Osaka": "09:00",
        "Shin-Kobe": "09:14",
        "Okayama": "09:46",
        "Fukuyama": "10:03",
        "Hiroshima": "10:27",
        "Kokura": "11:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023501.html"
    },
    {
      "type": "Nozomi",
      "number": 115,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:42",
        "Shinagawa": "06:49",
        "Shin-Yokohama": "07:00",
        "Nagoya": "08:17",
        "Kyoto": "08:53",
        "Shin-Osaka": "09:08",
        "Shin-Kobe": "09:21",
        "Himeji": "09:37",
        "Okayama": "09:58",
        "Hiroshima": "10:37",
        "Kokura": "11:23",
        "Hakata": "11:39"
      },
      "arrivals": {
        "Shinagawa": "06:48",
        "Shin-Yokohama": "06:59",
        "Nagoya": "08:16",
        "Kyoto": "08:51",
        "Shin-Osaka": "09:06",
        "Shin-Kobe": "09:20",
        "Himeji": "09:36",
        "Okayama": "09:57",
        "Hiroshima": "10:36",
        "Kokura": "11:22"
      },
      "days": "0fef100000800c0e08000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089341.html"
    },
    {
      "type": "Nozomi",
      "number": 231,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:42",
        "Shinagawa": "06:49",
        "Shin-Yokohama": "07:00",
        "Nagoya": "08:17",
        "Kyoto": "08:53",
        "Shin-Osaka": "09:06"
      },
      "arrivals": {
        "Shinagawa": "06:48",
        "Shin-Yokohama": "06:59",
        "Nagoya": "08:16",
        "Kyoto": "08:51"
      },
      "days": "f010ebefdf3f72f173f7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026361.html"
    },
    {
      "type": "Nozomi",
      "number": 7,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "06:48",
        "Shinagawa": "06:55",
        "Shin-Yokohama": "07:06",
        "Nagoya": "08:27",
        "Kyoto": "09:02",
        "Shin-Osaka": "09:17",
        "Shin-Kobe": "09:30",
        "Himeji": "09:46",
        "Okayama": "10:06",
        "Hiroshima": "10:43",
        "Kokura": "11:30",
        "Hakata": "11:45"
      },
      "arrivals": {
        "Shinagawa": "06:54",
        "Shin-Yokohama": "07:05",
        "Nagoya": "08:25",
        "Kyoto": "09:01",
        "Shin-Osaka": "09:15",
        "Shin-Kobe": "09:29",
        "Himeji": "09:45",
        "Okayama": "10:05",
        "Hiroshima": "10:42",
        "Kokura": "11:29"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021281.html"
    },
    {
      "type": "Kodama",
      "number": 803,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:57",
        "Shinagawa": "07:04",
        "Shin-Yokohama": "07:15",
        "Odawara": "07:35",
        "Atami": "07:43",
        "Mishima": "07:54",
        "Shin-Fuji": "08:07",
        "Shizuoka": "08:21",
        "Kakegawa": "08:38",
        "Hamamatsu": "08:52",
        "Toyohashi": "09:09",
        "Mikawa-Anjo": "09:27",
        "Nagoya": "09:43",
        "Gifu-Hashima": "09:58",
        "Maibara": "10:16",
        "Kyoto": "10:36",
        "Shin-Osaka": "10:51"
      },
      "arrivals": {
        "Shinagawa": "07:03",
        "Shin-Yokohama": "07:14",
        "Odawara": "07:30",
        "Atami": "07:42",
        "Mishima": "07:50",
        "Shin-Fuji": "08:03",
        "Shizuoka": "08:18",
        "Kakegawa": "08:34",
        "Hamamatsu": "08:48",
        "Toyohashi": "09:04",
        "Mikawa-Anjo": "09:21",
        "Nagoya": "09:37",
        "Gifu-Hashima": "09:53",
        "Maibara": "10:10",
        "Kyoto": "10:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128341.html"
    },
    {
      "type": "Nozomi",
      "number": 117,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "07:00",
        "Shinagawa": "07:07",
        "Shin-Yokohama": "07:18",
        "Nagoya": "08:39",
        "Kyoto": "09:14",
        "Shin-Osaka": "09:29",
        "Shin-Kobe": "09:42",
        "Himeji": "09:58",
        "Okayama": "10:19",
        "Hiroshima": "10:55"
      },
      "arrivals": {
        "Shinagawa": "07:06",
        "Shin-Yokohama": "07:17",
        "Nagoya": "08:38",
        "Kyoto": "09:12",
        "Shin-Osaka": "09:27",
        "Shin-Kobe": "09:41",
        "Himeji": "09:57",
        "Okayama": "10:18"
      },
      "days": "07ff102400035a0688000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089351.html"
    },
    {
      "type": "Nozomi",
      "number": 233,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:00",
        "Shinagawa": "07:07",
        "Shin-Yokohama": "07:18",
        "Nagoya": "08:39",
        "Kyoto": "09:14",
        "Shin-Osaka": "09:27"
      },
      "arrivals": {
        "Shinagawa": "07:06",
        "Shin-Yokohama": "07:17",
        "Nagoya": "08:38",
        "Kyoto": "09:12"
      },
      "days": "f800efdbfffca5f977ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026351.html"
    },
    {
      "type": "Hikari",
      "number": 701,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "07:03",
        "Shinagawa": "07:10",
        "Shin-Yokohama": "07:21",
        "Shizuoka": "08:07",
        "Hamamatsu": "08:31",
        "Nagoya": "09:03",
        "Kyoto": "09:43",
        "Shin-Osaka": "09:59",
        "Shin-Kobe": "10:12",
        "Nishi-Akashi": "10:23",
        "Himeji": "10:36",
        "Aioi": "10:50",
        "Okayama": "11:06"
      },
      "arrivals": {
        "Shinagawa": "07:09",
        "Shin-Yokohama": "07:20",
        "Shizuoka": "08:02",
        "Hamamatsu": "08:27",
        "Nagoya": "09:01",
        "Kyoto": "09:37",
        "Shin-Osaka": "09:57",
        "Shin-Kobe": "10:11",
        "Nishi-Akashi": "10:19",
        "Himeji": "10:33",
        "Aioi": "10:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127871.html"
    },
    {
      "type": "Nozomi",
      "number": 315,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:09",
        "Shinagawa": "07:17",
        "Shin-Yokohama": "07:29",
        "Nagoya": "08:47",
        "Kyoto": "09:22",
        "Shin-Osaka": "09:36"
      },
      "arrivals": {
        "Shinagawa": "07:16",
        "Shin-Yokohama": "07:28",
        "Nagoya": "08:45",
        "Kyoto": "09:21"
      },
      "days": "86e0100000010a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021541.html"
    },
    {
      "type": "Nozomi",
      "number": 9,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:12",
        "Shinagawa": "07:19",
        "Shin-Yokohama": "07:31",
        "Nagoya": "08:49",
        "Kyoto": "09:25",
        "Shin-Osaka": "09:41",
        "Shin-Kobe": "09:54",
        "Okayama": "10:26",
        "Hiroshima": "11:03",
        "Shin-Yamaguchi": "11:34",
        "Kokura": "11:54",
        "Hakata": "12:09"
      },
      "arrivals": {
        "Shinagawa": "07:18",
        "Shin-Yokohama": "07:30",
        "Nagoya": "08:48",
        "Kyoto": "09:23",
        "Shin-Osaka": "09:39",
        "Shin-Kobe": "09:53",
        "Okayama": "10:25",
        "Hiroshima": "11:02",
        "Shin-Yamaguchi": "11:33",
        "Kokura": "11:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023491.html"
    },
    {
      "type": "Nozomi",
      "number": 317,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:18",
        "Shinagawa": "07:25",
        "Shin-Yokohama": "07:37",
        "Nagoya": "08:55",
        "Kyoto": "09:31",
        "Shin-Osaka": "09:45"
      },
      "arrivals": {
        "Shinagawa": "07:24",
        "Shin-Yokohama": "07:36",
        "Nagoya": "08:54",
        "Kyoto": "09:29"
      },
      "days": "bff013efda9f7efe78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021551.html"
    },
    {
      "type": "Nozomi",
      "number": 119,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:21",
        "Shinagawa": "07:28",
        "Shin-Yokohama": "07:39",
        "Nagoya": "08:58",
        "Kyoto": "09:33",
        "Shin-Osaka": "09:50",
        "Shin-Kobe": "10:03",
        "Okayama": "10:37",
        "Hiroshima": "11:12",
        "Tokuyama": "11:34",
        "Kokura": "12:03",
        "Hakata": "12:18"
      },
      "arrivals": {
        "Shinagawa": "07:27",
        "Shin-Yokohama": "07:38",
        "Nagoya": "08:56",
        "Kyoto": "09:32",
        "Shin-Osaka": "09:48",
        "Shin-Kobe": "10:02",
        "Okayama": "10:36",
        "Hiroshima": "11:11",
        "Tokuyama": "11:33",
        "Kokura": "12:02"
      },
      "days": "0fef102444800a04c8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089371.html"
    },
    {
      "type": "Nozomi",
      "number": 119,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "07:21",
        "Shinagawa": "07:28",
        "Shin-Yokohama": "07:39",
        "Nagoya": "08:58",
        "Kyoto": "09:33",
        "Shin-Osaka": "09:50",
        "Shin-Kobe": "10:03",
        "Okayama": "10:37",
        "Hiroshima": "11:11"
      },
      "arrivals": {
        "Shinagawa": "07:27",
        "Shin-Yokohama": "07:38",
        "Nagoya": "08:56",
        "Kyoto": "09:32",
        "Shin-Osaka": "09:48",
        "Shin-Kobe": "10:02",
        "Okayama": "10:36"
      },
      "days": "000000000800001020000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089361.html"
    },
    {
      "type": "Nozomi",
      "number": 235,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:21",
        "Shinagawa": "07:28",
        "Shin-Yokohama": "07:39",
        "Nagoya": "08:58",
        "Kyoto": "09:33",
        "Shin-Osaka": "09:48"
      },
      "arrivals": {
        "Shinagawa": "07:27",
        "Shin-Yokohama": "07:38",
        "Nagoya": "08:56",
        "Kyoto": "09:32"
      },
      "days": "f000ebdbb37f75eb17f7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026341.html"
    },
    {
      "type": "Kodama",
      "number": 805,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "07:27",
        "Shinagawa": "07:34",
        "Shin-Yokohama": "07:45",
        "Odawara": "08:05",
        "Atami": "08:13",
        "Mishima": "08:24",
        "Shin-Fuji": "08:37",
        "Shizuoka": "08:53",
        "Kakegawa": "09:08",
        "Hamamatsu": "09:23",
        "Toyohashi": "09:39",
        "Mikawa-Anjo": "09:55",
        "Nagoya": "10:06"
      },
      "arrivals": {
        "Shinagawa": "07:33",
        "Shin-Yokohama": "07:44",
        "Odawara": "08:00",
        "Atami": "08:12",
        "Mishima": "08:20",
        "Shin-Fuji": "08:32",
        "Shizuoka": "08:48",
        "Kakegawa": "09:06",
        "Hamamatsu": "09:19",
        "Toyohashi": "09:34",
        "Mikawa-Anjo": "09:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128351.html"
    },
    {
      "type": "Nozomi",
      "number": 11,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:30",
        "Shinagawa": "07:37",
        "Shin-Yokohama": "07:48",
        "Nagoya": "09:10",
        "Kyoto": "09:46",
        "Shin-Osaka": "10:02",
        "Shin-Kobe": "10:15",
        "Okayama": "10:47",
        "Fukuyama": "11:04",
        "Hiroshima": "11:28",
        "Kokura": "12:14",
        "Hakata": "12:30"
      },
      "arrivals": {
        "Shinagawa": "07:36",
        "Shin-Yokohama": "07:47",
        "Nagoya": "09:09",
        "Kyoto": "09:44",
        "Shin-Osaka": "10:00",
        "Shin-Kobe": "10:14",
        "Okayama": "10:46",
        "Fukuyama": "11:03",
        "Hiroshima": "11:27",
        "Kokura": "12:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/000/001231.html"
    },
    {
      "type": "Hikari",
      "number": 633,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:36",
        "Shinagawa": "07:43",
        "Shin-Yokohama": "07:54",
        "Odawara": "08:11",
        "Nagoya": "09:21",
        "Gifu-Hashima": "09:35",
        "Maibara": "09:53",
        "Kyoto": "10:14",
        "Shin-Osaka": "10:27"
      },
      "arrivals": {
        "Shinagawa": "07:42",
        "Shin-Yokohama": "07:53",
        "Odawara": "08:09",
        "Nagoya": "09:19",
        "Gifu-Hashima": "09:30",
        "Maibara": "09:48",
        "Kyoto": "10:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026621.html"
    },
    {
      "type": "Nozomi",
      "number": 121,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:39",
        "Shinagawa": "07:46",
        "Shin-Yokohama": "07:58",
        "Nagoya": "09:17",
        "Kyoto": "09:52",
        "Shin-Osaka": "10:08",
        "Shin-Kobe": "10:21",
        "Okayama": "10:54",
        "Fukuyama": "11:10",
        "Hiroshima": "11:34",
        "Kokura": "12:23",
        "Hakata": "12:39"
      },
      "arrivals": {
        "Shinagawa": "07:45",
        "Shin-Yokohama": "07:57",
        "Nagoya": "09:15",
        "Kyoto": "09:50",
        "Shin-Osaka": "10:06",
        "Shin-Kobe": "10:20",
        "Okayama": "10:53",
        "Fukuyama": "11:09",
        "Hiroshima": "11:33",
        "Kokura": "12:22"
      },
      "days": "0fff12000001000408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067851.html"
    },
    {
      "type": "Nozomi",
      "number": 121,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "07:39",
        "Shinagawa": "07:46",
        "Shin-Yokohama": "07:58",
        "Nagoya": "09:17",
        "Kyoto": "09:52",
        "Shin-Osaka": "10:08",
        "Shin-Kobe": "10:21",
        "Okayama": "10:54",
        "Fukuyama": "11:10",
        "Hiroshima": "11:33"
      },
      "arrivals": {
        "Shinagawa": "07:45",
        "Shin-Yokohama": "07:57",
        "Nagoya": "09:15",
        "Kyoto": "09:50",
        "Shin-Osaka": "10:06",
        "Shin-Kobe": "10:20",
        "Okayama": "10:53",
        "Fukuyama": "11:09"
      },
      "days": "000000000000040000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089381.html"
    },
    {
      "type": "Nozomi",
      "number": 237,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:39",
        "Shinagawa": "07:46",
        "Shin-Yokohama": "07:58",
        "Nagoya": "09:17",
        "Kyoto": "09:52",
        "Shin-Osaka": "10:06"
      },
      "arrivals": {
        "Shinagawa": "07:45",
        "Shin-Yokohama": "07:57",
        "Nagoya": "09:15",
        "Kyoto": "09:50"
      },
      "days": "f000edfffffefbfbf7ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026331.html"
    },
    {
      "type": "Nozomi",
      "number": 323,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:45",
        "Shinagawa": "07:53",
        "Shin-Yokohama": "08:05",
        "Nagoya": "09:24",
        "Kyoto": "09:59",
        "Shin-Osaka": "10:12"
      },
      "arrivals": {
        "Shinagawa": "07:52",
        "Shin-Yokohama": "08:04",
        "Nagoya": "09:23",
        "Kyoto": "09:57"
      },
      "days": "00000a20208103b8f4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021581.html"
    },
    {
      "type": "Nozomi",
      "number": 13,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:48",
        "Shinagawa": "07:55",
        "Shin-Yokohama": "08:07",
        "Nagoya": "09:27",
        "Kyoto": "10:02",
        "Shin-Osaka": "10:17",
        "Shin-Kobe": "10:30",
        "Okayama": "11:03",
        "Hiroshima": "11:39",
        "Tokuyama": "12:02",
        "Kokura": "12:30",
        "Hakata": "12:45"
      },
      "arrivals": {
        "Shinagawa": "07:54",
        "Shin-Yokohama": "08:06",
        "Nagoya": "09:25",
        "Kyoto": "10:00",
        "Shin-Osaka": "10:15",
        "Shin-Kobe": "10:29",
        "Okayama": "11:02",
        "Hiroshima": "11:38",
        "Tokuyama": "12:01",
        "Kokura": "12:29"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/000/003201.html"
    },
    {
      "type": "Nozomi",
      "number": 325,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:51",
        "Shinagawa": "07:59",
        "Shin-Yokohama": "08:10",
        "Nagoya": "09:33",
        "Kyoto": "10:08",
        "Shin-Osaka": "10:21"
      },
      "arrivals": {
        "Shinagawa": "07:58",
        "Shin-Yokohama": "08:09",
        "Nagoya": "09:32",
        "Kyoto": "10:06"
      },
      "days": "47e0108082020e1400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027041.html"
    },
    {
      "type": "Nozomi",
      "number": 327,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:54",
        "Shinagawa": "08:01",
        "Shin-Yokohama": "08:13",
        "Nagoya": "09:35",
        "Kyoto": "10:11",
        "Shin-Osaka": "10:24"
      },
      "arrivals": {
        "Shinagawa": "08:00",
        "Shin-Yokohama": "08:12",
        "Nagoya": "09:34",
        "Kyoto": "10:09"
      },
      "days": "b8001b6f55bd1aeff8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027031.html"
    },
    {
      "type": "Kodama",
      "number": 807,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:57",
        "Shinagawa": "08:04",
        "Shin-Yokohama": "08:15",
        "Odawara": "08:35",
        "Atami": "08:43",
        "Mishima": "08:54",
        "Shin-Fuji": "09:07",
        "Shizuoka": "09:21",
        "Kakegawa": "09:38",
        "Hamamatsu": "09:52",
        "Toyohashi": "10:09",
        "Mikawa-Anjo": "10:26",
        "Nagoya": "10:43",
        "Gifu-Hashima": "10:58",
        "Maibara": "11:16",
        "Kyoto": "11:36",
        "Shin-Osaka": "11:51"
      },
      "arrivals": {
        "Shinagawa": "08:03",
        "Shin-Yokohama": "08:14",
        "Odawara": "08:30",
        "Atami": "08:42",
        "Mishima": "08:50",
        "Shin-Fuji": "09:03",
        "Shizuoka": "09:18",
        "Kakegawa": "09:34",
        "Hamamatsu": "09:48",
        "Toyohashi": "10:04",
        "Mikawa-Anjo": "10:21",
        "Nagoya": "10:37",
        "Gifu-Hashima": "10:53",
        "Maibara": "11:10",
        "Kyoto": "11:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128361.html"
    },
    {
      "type": "Nozomi",
      "number": 61,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "08:00",
        "Shinagawa": "08:07",
        "Shin-Yokohama": "08:18",
        "Nagoya": "09:41",
        "Kyoto": "10:16",
        "Shin-Osaka": "10:32",
        "Shin-Kobe": "10:45",
        "Himeji": "11:01",
        "Okayama": "11:21",
        "Hiroshima": "11:59"
      },
      "arrivals": {
        "Shinagawa": "08:06",
        "Shin-Yokohama": "08:17",
        "Nagoya": "09:39",
        "Kyoto": "10:15",
        "Shin-Osaka": "10:30",
        "Shin-Kobe": "10:44",
        "Himeji": "11:00",
        "Okayama": "11:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089041.html"
    },
    {
      "type": "Hikari",
      "number": 703,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "08:03",
        "Shinagawa": "08:10",
        "Shin-Yokohama": "08:21",
        "Shizuoka": "09:07",
        "Hamamatsu": "09:31",
        "Nagoya": "10:03",
        "Kyoto": "10:43",
        "Shin-Osaka": "10:59",
        "Shin-Kobe": "11:12",
        "Nishi-Akashi": "11:23",
        "Himeji": "11:36",
        "Aioi": "11:47",
        "Okayama": "12:02"
      },
      "arrivals": {
        "Shinagawa": "08:09",
        "Shin-Yokohama": "08:20",
        "Shizuoka": "09:02",
        "Hamamatsu": "09:27",
        "Nagoya": "10:01",
        "Kyoto": "10:37",
        "Shin-Osaka": "10:57",
        "Shin-Kobe": "11:11",
        "Nishi-Akashi": "11:19",
        "Himeji": "11:33",
        "Aioi": "11:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127881.html"
    },
    {
      "type": "Nozomi",
      "number": 329,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:09",
        "Shinagawa": "08:17",
        "Shin-Yokohama": "08:29",
        "Nagoya": "09:47",
        "Kyoto": "10:22",
        "Shin-Osaka": "10:36"
      },
      "arrivals": {
        "Shinagawa": "08:16",
        "Shin-Yokohama": "08:28",
        "Nagoya": "09:45",
        "Kyoto": "10:21"
      },
      "days": "bff09affff9f5ffefc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027021.html"
    },
    {
      "type": "Nozomi",
      "number": 15,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:12",
        "Shinagawa": "08:19",
        "Shin-Yokohama": "08:31",
        "Nagoya": "09:49",
        "Kyoto": "10:25",
        "Shin-Osaka": "10:41",
        "Shin-Kobe": "10:54",
        "Okayama": "11:26",
        "Hiroshima": "12:03",
        "Shin-Yamaguchi": "12:34",
        "Kokura": "12:54",
        "Hakata": "13:09"
      },
      "arrivals": {
        "Shinagawa": "08:18",
        "Shin-Yokohama": "08:30",
        "Nagoya": "09:48",
        "Kyoto": "10:23",
        "Shin-Osaka": "10:39",
        "Shin-Kobe": "10:53",
        "Okayama": "11:25",
        "Hiroshima": "12:02",
        "Shin-Yamaguchi": "12:34",
        "Kokura": "12:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/005251.html"
    },
    {
      "type": "Nozomi",
      "number": 331,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:18",
        "Shinagawa": "08:25",
        "Shin-Yokohama": "08:37",
        "Nagoya": "09:55",
        "Kyoto": "10:31",
        "Shin-Osaka": "10:45"
      },
      "arrivals": {
        "Shinagawa": "08:24",
        "Shin-Yokohama": "08:36",
        "Nagoya": "09:54",
        "Kyoto": "10:29"
      },
      "days": "0fe819a0c0871efef8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026471.html"
    },
    {
      "type": "Nozomi",
      "number": 127,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:21",
        "Shinagawa": "08:28",
        "Shin-Yokohama": "08:39",
        "Nagoya": "09:58",
        "Kyoto": "10:33",
        "Shin-Osaka": "10:50",
        "Shin-Kobe": "11:03",
        "Himeji": "11:19",
        "Okayama": "11:40",
        "Hiroshima": "12:16",
        "Kokura": "13:03",
        "Hakata": "13:18"
      },
      "arrivals": {
        "Shinagawa": "08:27",
        "Shin-Yokohama": "08:38",
        "Nagoya": "09:56",
        "Kyoto": "10:32",
        "Shin-Osaka": "10:48",
        "Shin-Kobe": "11:02",
        "Himeji": "11:18",
        "Okayama": "11:39",
        "Hiroshima": "12:15",
        "Kokura": "13:02"
      },
      "days": "0fee102400800a0088000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067871.html"
    },
    {
      "type": "Nozomi",
      "number": 127,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "08:21",
        "Shinagawa": "08:28",
        "Shin-Yokohama": "08:39",
        "Nagoya": "09:58",
        "Kyoto": "10:33",
        "Shin-Osaka": "10:50",
        "Shin-Kobe": "11:03",
        "Himeji": "11:19",
        "Okayama": "11:40",
        "Hiroshima": "12:15"
      },
      "arrivals": {
        "Shinagawa": "08:27",
        "Shin-Yokohama": "08:38",
        "Nagoya": "09:56",
        "Kyoto": "10:32",
        "Shin-Osaka": "10:48",
        "Shin-Kobe": "11:02",
        "Himeji": "11:18",
        "Okayama": "11:39"
      },
      "days": "000000010000000c00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067861.html"
    },
    {
      "type": "Nozomi",
      "number": 239,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:21",
        "Shinagawa": "08:28",
        "Shin-Yokohama": "08:39",
        "Nagoya": "09:58",
        "Kyoto": "10:33",
        "Shin-Osaka": "10:48"
      },
      "arrivals": {
        "Shinagawa": "08:27",
        "Shin-Yokohama": "08:38",
        "Nagoya": "09:56",
        "Kyoto": "10:32"
      },
      "days": "f011efdaff7ff5f377ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026321.html"
    },
    {
      "type": "Nozomi",
      "number": 333,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:24",
        "Shinagawa": "08:31",
        "Shin-Yokohama": "08:43",
        "Nagoya": "10:05",
        "Kyoto": "10:41",
        "Shin-Osaka": "10:54"
      },
      "arrivals": {
        "Shinagawa": "08:30",
        "Shin-Yokohama": "08:42",
        "Nagoya": "10:04",
        "Kyoto": "10:39"
      },
      "days": "87e0122148014b0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027011.html"
    },
    {
      "type": "Kodama",
      "number": 809,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "08:27",
        "Shinagawa": "08:34",
        "Shin-Yokohama": "08:45",
        "Odawara": "09:05",
        "Atami": "09:13",
        "Mishima": "09:24",
        "Shin-Fuji": "09:37",
        "Shizuoka": "09:53",
        "Kakegawa": "10:08",
        "Hamamatsu": "10:23",
        "Toyohashi": "10:39",
        "Mikawa-Anjo": "10:55",
        "Nagoya": "11:06"
      },
      "arrivals": {
        "Shinagawa": "08:33",
        "Shin-Yokohama": "08:44",
        "Odawara": "09:00",
        "Atami": "09:12",
        "Mishima": "09:20",
        "Shin-Fuji": "09:32",
        "Shizuoka": "09:48",
        "Kakegawa": "10:06",
        "Hamamatsu": "10:19",
        "Toyohashi": "10:34",
        "Mikawa-Anjo": "10:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128371.html"
    },
    {
      "type": "Nozomi",
      "number": 17,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:30",
        "Shinagawa": "08:37",
        "Shin-Yokohama": "08:48",
        "Nagoya": "10:10",
        "Kyoto": "10:46",
        "Shin-Osaka": "11:02",
        "Shin-Kobe": "11:15",
        "Okayama": "11:48",
        "Fukuyama": "12:04",
        "Hiroshima": "12:28",
        "Kokura": "13:14",
        "Hakata": "13:30"
      },
      "arrivals": {
        "Shinagawa": "08:36",
        "Shin-Yokohama": "08:47",
        "Nagoya": "10:09",
        "Kyoto": "10:44",
        "Shin-Osaka": "11:00",
        "Shin-Kobe": "11:14",
        "Okayama": "11:47",
        "Fukuyama": "12:03",
        "Hiroshima": "12:27",
        "Kokura": "13:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021291.html"
    },
    {
      "type": "Hikari",
      "number": 635,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:33",
        "Shinagawa": "08:40",
        "Shin-Yokohama": "08:51",
        "Toyohashi": "10:00",
        "Nagoya": "10:21",
        "Gifu-Hashima": "10:35",
        "Maibara": "10:53",
        "Kyoto": "11:14",
        "Shin-Osaka": "11:27"
      },
      "arrivals": {
        "Shinagawa": "08:39",
        "Shin-Yokohama": "08:50",
        "Toyohashi": "09:55",
        "Nagoya": "10:19",
        "Gifu-Hashima": "10:30",
        "Maibara": "10:48",
        "Kyoto": "11:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062191.html"
    },
    {
      "type": "Nozomi",
      "number": 129,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:39",
        "Shinagawa": "08:46",
        "Shin-Yokohama": "08:58",
        "Nagoya": "10:16",
        "Kyoto": "10:52",
        "Shin-Osaka": "11:08",
        "Shin-Kobe": "11:21",
        "Okayama": "11:54",
        "Fukuyama": "12:10",
        "Hiroshima": "12:34",
        "Kokura": "13:23",
        "Hakata": "13:39"
      },
      "arrivals": {
        "Shinagawa": "08:45",
        "Shin-Yokohama": "08:57",
        "Nagoya": "10:15",
        "Kyoto": "10:50",
        "Shin-Osaka": "11:06",
        "Shin-Kobe": "11:20",
        "Okayama": "11:53",
        "Fukuyama": "12:09",
        "Hiroshima": "12:33",
        "Kokura": "13:22"
      },
      "days": "1fff000040030006a0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089411.html"
    },
    {
      "type": "Nozomi",
      "number": 129,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "08:39",
        "Shinagawa": "08:46",
        "Shin-Yokohama": "08:58",
        "Nagoya": "10:16",
        "Kyoto": "10:52",
        "Shin-Osaka": "11:08",
        "Shin-Kobe": "11:21",
        "Okayama": "11:54",
        "Fukuyama": "12:10",
        "Hiroshima": "12:33"
      },
      "arrivals": {
        "Shinagawa": "08:45",
        "Shin-Yokohama": "08:57",
        "Nagoya": "10:15",
        "Kyoto": "10:50",
        "Shin-Osaka": "11:06",
        "Shin-Kobe": "11:20",
        "Okayama": "11:53",
        "Fukuyama": "12:09"
      },
      "days": "000000000000008000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089401.html"
    },
    {
      "type": "Nozomi",
      "number": 241,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:39",
        "Shinagawa": "08:46",
        "Shin-Yokohama": "08:58",
        "Nagoya": "10:16",
        "Kyoto": "10:52",
        "Shin-Osaka": "11:06"
      },
      "arrivals": {
        "Shinagawa": "08:45",
        "Shin-Yokohama": "08:57",
        "Nagoya": "10:15",
        "Kyoto": "10:50"
      },
      "days": "e000ffffbffcff795fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026311.html"
    },
    {
      "type": "Nozomi",
      "number": 131,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:45",
        "Shinagawa": "08:53",
        "Shin-Yokohama": "09:05",
        "Nagoya": "10:24",
        "Kyoto": "10:59",
        "Shin-Osaka": "11:14",
        "Shin-Kobe": "11:27",
        "Okayama": "11:59",
        "Hiroshima": "12:38",
        "Shin-Yamaguchi": "13:09",
        "Kokura": "13:29",
        "Hakata": "13:45"
      },
      "arrivals": {
        "Shinagawa": "08:52",
        "Shin-Yokohama": "09:04",
        "Nagoya": "10:23",
        "Kyoto": "10:57",
        "Shin-Osaka": "11:12",
        "Shin-Kobe": "11:26",
        "Okayama": "11:58",
        "Hiroshima": "12:37",
        "Shin-Yamaguchi": "13:09",
        "Kokura": "13:28"
      },
      "days": "07ef10000000080408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062741.html"
    },
    {
      "type": "Nozomi",
      "number": 337,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:45",
        "Shinagawa": "08:53",
        "Shin-Yokohama": "09:05",
        "Nagoya": "10:24",
        "Kyoto": "10:59",
        "Shin-Osaka": "11:12"
      },
      "arrivals": {
        "Shinagawa": "08:52",
        "Shin-Yokohama": "09:04",
        "Nagoya": "10:23",
        "Kyoto": "10:57"
      },
      "days": "080000204081029a30000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026981.html"
    },
    {
      "type": "Nozomi",
      "number": 63,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "08:48",
        "Shinagawa": "08:55",
        "Shin-Yokohama": "09:07",
        "Nagoya": "10:27",
        "Kyoto": "11:02",
        "Shin-Osaka": "11:17",
        "Shin-Kobe": "11:30",
        "Himeji": "11:46",
        "Okayama": "12:06",
        "Hiroshima": "12:42"
      },
      "arrivals": {
        "Shinagawa": "08:54",
        "Shin-Yokohama": "09:06",
        "Nagoya": "10:25",
        "Kyoto": "11:00",
        "Shin-Osaka": "11:15",
        "Shin-Kobe": "11:29",
        "Himeji": "11:45",
        "Okayama": "12:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089051.html"
    },
    {
      "type": "Nozomi",
      "number": 339,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:51",
        "Shinagawa": "08:59",
        "Shin-Yokohama": "09:10",
        "Nagoya": "10:33",
        "Kyoto": "11:08",
        "Shin-Osaka": "11:21"
      },
      "arrivals": {
        "Shinagawa": "08:58",
        "Shin-Yokohama": "09:09",
        "Nagoya": "10:32",
        "Kyoto": "11:06"
      },
      "days": "fff0fffffffffffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026971.html"
    },
    {
      "type": "Nozomi",
      "number": 341,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:54",
        "Shinagawa": "09:01",
        "Shin-Yokohama": "09:13",
        "Nagoya": "10:35",
        "Kyoto": "11:11",
        "Shin-Osaka": "11:24"
      },
      "arrivals": {
        "Shinagawa": "09:00",
        "Shin-Yokohama": "09:12",
        "Nagoya": "10:34",
        "Kyoto": "11:09"
      },
      "days": "0100100000010a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026961.html"
    },
    {
      "type": "Kodama",
      "number": 811,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:57",
        "Shinagawa": "09:04",
        "Shin-Yokohama": "09:15",
        "Odawara": "09:35",
        "Atami": "09:43",
        "Mishima": "09:54",
        "Shin-Fuji": "10:07",
        "Shizuoka": "10:21",
        "Kakegawa": "10:38",
        "Hamamatsu": "10:52",
        "Toyohashi": "11:09",
        "Mikawa-Anjo": "11:26",
        "Nagoya": "11:43",
        "Gifu-Hashima": "11:58",
        "Maibara": "12:16",
        "Kyoto": "12:36",
        "Shin-Osaka": "12:51"
      },
      "arrivals": {
        "Shinagawa": "09:03",
        "Shin-Yokohama": "09:14",
        "Odawara": "09:30",
        "Atami": "09:42",
        "Mishima": "09:50",
        "Shin-Fuji": "10:03",
        "Shizuoka": "10:18",
        "Kakegawa": "10:34",
        "Hamamatsu": "10:48",
        "Toyohashi": "11:04",
        "Mikawa-Anjo": "11:21",
        "Nagoya": "11:37",
        "Gifu-Hashima": "11:53",
        "Maibara": "12:10",
        "Kyoto": "12:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128381.html"
    },
    {
      "type": "Nozomi",
      "number": 135,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:00",
        "Shinagawa": "09:07",
        "Shin-Yokohama": "09:18",
        "Nagoya": "10:41",
        "Kyoto": "11:16",
        "Shin-Osaka": "11:32",
        "Shin-Kobe": "11:45",
        "Okayama": "12:18",
        "Hiroshima": "12:57",
        "Tokuyama": "13:19",
        "Kokura": "13:47",
        "Hakata": "14:03"
      },
      "arrivals": {
        "Shinagawa": "09:06",
        "Shin-Yokohama": "09:17",
        "Nagoya": "10:39",
        "Kyoto": "11:15",
        "Shin-Osaka": "11:30",
        "Shin-Kobe": "11:44",
        "Okayama": "12:17",
        "Hiroshima": "12:56",
        "Tokuyama": "13:18",
        "Kokura": "13:46"
      },
      "days": "0fef02600080060dc0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067891.html"
    },
    {
      "type": "Nozomi",
      "number": 243,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:00",
        "Shinagawa": "09:07",
        "Shin-Yokohama": "09:18",
        "Nagoya": "10:41",
        "Kyoto": "11:16",
        "Shin-Osaka": "11:30"
      },
      "arrivals": {
        "Shinagawa": "09:06",
        "Shin-Yokohama": "09:17",
        "Nagoya": "10:39",
        "Kyoto": "11:15"
      },
      "days": "f010fd9fff7ff9f23fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026301.html"
    },
    {
      "type": "Hikari",
      "number": 705,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "09:03",
        "Shinagawa": "09:10",
        "Shin-Yokohama": "09:21",
        "Mishima": "09:46",
        "Shizuoka": "10:07",
        "Hamamatsu": "10:31",
        "Nagoya": "11:03",
        "Kyoto": "11:43",
        "Shin-Osaka": "11:59",
        "Shin-Kobe": "12:12",
        "Nishi-Akashi": "12:23",
        "Himeji": "12:36",
        "Aioi": "12:47",
        "Okayama": "13:02"
      },
      "arrivals": {
        "Shinagawa": "09:09",
        "Shin-Yokohama": "09:20",
        "Mishima": "09:45",
        "Shizuoka": "10:02",
        "Hamamatsu": "10:27",
        "Nagoya": "11:01",
        "Kyoto": "11:37",
        "Shin-Osaka": "11:57",
        "Shin-Kobe": "12:11",
        "Nishi-Akashi": "12:19",
        "Himeji": "12:33",
        "Aioi": "12:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127891.html"
    },
    {
      "type": "Nozomi",
      "number": 245,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:09",
        "Shinagawa": "09:17",
        "Shin-Yokohama": "09:29",
        "Nagoya": "10:47",
        "Kyoto": "11:22",
        "Shin-Osaka": "11:36"
      },
      "arrivals": {
        "Shinagawa": "09:16",
        "Shin-Yokohama": "09:28",
        "Nagoya": "10:45",
        "Kyoto": "11:21"
      },
      "days": "fffffbffffff7ffffff7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026291.html"
    },
    {
      "type": "Nozomi",
      "number": 19,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:12",
        "Shinagawa": "09:19",
        "Shin-Yokohama": "09:31",
        "Nagoya": "10:49",
        "Kyoto": "11:25",
        "Shin-Osaka": "11:41",
        "Shin-Kobe": "11:54",
        "Okayama": "12:26",
        "Hiroshima": "13:03",
        "Shin-Yamaguchi": "13:34",
        "Kokura": "13:54",
        "Hakata": "14:09"
      },
      "arrivals": {
        "Shinagawa": "09:18",
        "Shin-Yokohama": "09:30",
        "Nagoya": "10:48",
        "Kyoto": "11:23",
        "Shin-Osaka": "11:39",
        "Shin-Kobe": "11:53",
        "Okayama": "12:25",
        "Hiroshima": "13:02",
        "Shin-Yamaguchi": "13:34",
        "Kokura": "13:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/008021.html"
    },
    {
      "type": "Nozomi",
      "number": 343,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:18",
        "Shinagawa": "09:25",
        "Shin-Yokohama": "09:37",
        "Nagoya": "10:55",
        "Kyoto": "11:31",
        "Shin-Osaka": "11:45"
      },
      "arrivals": {
        "Shinagawa": "09:24",
        "Shin-Yokohama": "09:36",
        "Nagoya": "10:54",
        "Kyoto": "11:29"
      },
      "days": "aff01ae6d1875ffe78000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026951.html"
    },
    {
      "type": "Nozomi",
      "number": 247,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:21",
        "Shinagawa": "09:28",
        "Shin-Yokohama": "09:39",
        "Nagoya": "10:58",
        "Kyoto": "11:33",
        "Shin-Osaka": "11:48"
      },
      "arrivals": {
        "Shinagawa": "09:27",
        "Shin-Yokohama": "09:38",
        "Nagoya": "10:56",
        "Kyoto": "11:32"
      },
      "days": "f000effffffff5fbf7ffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026281.html"
    },
    {
      "type": "Nozomi",
      "number": 345,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:24",
        "Shinagawa": "09:31",
        "Shin-Yokohama": "09:43",
        "Nagoya": "11:05",
        "Kyoto": "11:41",
        "Shin-Osaka": "11:54"
      },
      "arrivals": {
        "Shinagawa": "09:30",
        "Shin-Yokohama": "09:42",
        "Nagoya": "11:04",
        "Kyoto": "11:39"
      },
      "days": "07f0102040810a1e3c000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026941.html"
    },
    {
      "type": "Kodama",
      "number": 813,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "09:27",
        "Shinagawa": "09:34",
        "Shin-Yokohama": "09:45",
        "Odawara": "10:05",
        "Atami": "10:13",
        "Mishima": "10:24",
        "Shin-Fuji": "10:37",
        "Shizuoka": "10:53",
        "Kakegawa": "11:08",
        "Hamamatsu": "11:23",
        "Toyohashi": "11:39",
        "Mikawa-Anjo": "11:55",
        "Nagoya": "12:06"
      },
      "arrivals": {
        "Shinagawa": "09:33",
        "Shin-Yokohama": "09:44",
        "Odawara": "10:00",
        "Atami": "10:12",
        "Mishima": "10:20",
        "Shin-Fuji": "10:32",
        "Shizuoka": "10:48",
        "Kakegawa": "11:06",
        "Hamamatsu": "11:19",
        "Toyohashi": "11:34",
        "Mikawa-Anjo": "11:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128391.html"
    },
    {
      "type": "Nozomi",
      "number": 21,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:30",
        "Shinagawa": "09:37",
        "Shin-Yokohama": "09:48",
        "Nagoya": "11:10",
        "Kyoto": "11:46",
        "Shin-Osaka": "12:02",
        "Shin-Kobe": "12:15",
        "Okayama": "12:48",
        "Fukuyama": "13:04",
        "Hiroshima": "13:28",
        "Kokura": "14:14",
        "Hakata": "14:30"
      },
      "arrivals": {
        "Shinagawa": "09:36",
        "Shin-Yokohama": "09:47",
        "Nagoya": "11:09",
        "Kyoto": "11:44",
        "Shin-Osaka": "12:00",
        "Shin-Kobe": "12:14",
        "Okayama": "12:47",
        "Fukuyama": "13:03",
        "Hiroshima": "13:27",
        "Kokura": "14:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/008391.html"
    },
    {
      "type": "Nozomi",
      "number": 347,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:33",
        "Shinagawa": "09:40",
        "Shin-Yokohama": "09:51",
        "Nagoya": "11:14",
        "Kyoto": "11:49",
        "Shin-Osaka": "12:03"
      },
      "arrivals": {
        "Shinagawa": "09:39",
        "Shin-Yokohama": "09:50",
        "Nagoya": "11:13",
        "Kyoto": "11:48"
      },
      "days": "07e010000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026921.html"
    },
    {
      "type": "Hikari",
      "number": 637,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:36",
        "Shinagawa": "09:43",
        "Shin-Yokohama": "09:54",
        "Odawara": "10:11",
        "Nagoya": "11:21",
        "Gifu-Hashima": "11:35",
        "Maibara": "11:53",
        "Kyoto": "12:14",
        "Shin-Osaka": "12:27"
      },
      "arrivals": {
        "Shinagawa": "09:42",
        "Shin-Yokohama": "09:53",
        "Odawara": "10:09",
        "Nagoya": "11:19",
        "Gifu-Hashima": "11:30",
        "Maibara": "11:48",
        "Kyoto": "12:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026611.html"
    },
    {
      "type": "Nozomi",
      "number": 139,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:39",
        "Shinagawa": "09:46",
        "Shin-Yokohama": "09:58",
        "Nagoya": "11:17",
        "Kyoto": "11:52",
        "Shin-Osaka": "12:08",
        "Shin-Kobe": "12:21",
        "Okayama": "12:54",
        "Fukuyama": "13:10",
        "Hiroshima": "13:34",
        "Kokura": "14:23",
        "Hakata": "14:39"
      },
      "arrivals": {
        "Shinagawa": "09:45",
        "Shin-Yokohama": "09:57",
        "Nagoya": "11:15",
        "Kyoto": "11:50",
        "Shin-Osaka": "12:06",
        "Shin-Kobe": "12:20",
        "Okayama": "12:53",
        "Fukuyama": "13:09",
        "Hiroshima": "13:33",
        "Kokura": "14:22"
      },
      "days": "9fff10800204080e00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067901.html"
    },
    {
      "type": "Nozomi",
      "number": 249,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:39",
        "Shinagawa": "09:46",
        "Shin-Yokohama": "09:58",
        "Nagoya": "11:17",
        "Kyoto": "11:52",
        "Shin-Osaka": "12:06"
      },
      "arrivals": {
        "Shinagawa": "09:45",
        "Shin-Yokohama": "09:57",
        "Nagoya": "11:15",
        "Kyoto": "11:50"
      },
      "days": "6000ef7ffdfbf7f1ffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026271.html"
    },
    {
      "type": "Nozomi",
      "number": 349,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:45",
        "Shinagawa": "09:53",
        "Shin-Yokohama": "10:05",
        "Nagoya": "11:24",
        "Kyoto": "11:59",
        "Shin-Osaka": "12:12"
      },
      "arrivals": {
        "Shinagawa": "09:52",
        "Shin-Yokohama": "10:04",
        "Nagoya": "11:23",
        "Kyoto": "11:57"
      },
      "days": "0810100000010a84d8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026911.html"
    },
    {
      "type": "Nozomi",
      "number": 65,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "09:48",
        "Shinagawa": "09:55",
        "Shin-Yokohama": "10:07",
        "Nagoya": "11:27",
        "Kyoto": "12:02",
        "Shin-Osaka": "12:17",
        "Shin-Kobe": "12:30",
        "Himeji": "12:46",
        "Okayama": "13:06",
        "Hiroshima": "13:42"
      },
      "arrivals": {
        "Shinagawa": "09:54",
        "Shin-Yokohama": "10:06",
        "Nagoya": "11:25",
        "Kyoto": "12:00",
        "Shin-Osaka": "12:15",
        "Shin-Kobe": "12:29",
        "Himeji": "12:45",
        "Okayama": "13:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089061.html"
    },
    {
      "type": "Nozomi",
      "number": 353,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:54",
        "Shinagawa": "10:01",
        "Shin-Yokohama": "10:13",
        "Nagoya": "11:35",
        "Kyoto": "12:11",
        "Shin-Osaka": "12:24"
      },
      "arrivals": {
        "Shinagawa": "10:00",
        "Shin-Yokohama": "10:12",
        "Nagoya": "11:34",
        "Kyoto": "12:09"
      },
      "days": "fff89ff7df9ffffff8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026891.html"
    },
    {
      "type": "Kodama",
      "number": 815,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:57",
        "Shinagawa": "10:04",
        "Shin-Yokohama": "10:15",
        "Odawara": "10:35",
        "Atami": "10:43",
        "Mishima": "10:54",
        "Shin-Fuji": "11:07",
        "Shizuoka": "11:21",
        "Kakegawa": "11:38",
        "Hamamatsu": "11:52",
        "Toyohashi": "12:09",
        "Mikawa-Anjo": "12:26",
        "Nagoya": "12:43",
        "Gifu-Hashima": "12:58",
        "Maibara": "13:16",
        "Kyoto": "13:36",
        "Shin-Osaka": "13:51"
      },
      "arrivals": {
        "Shinagawa": "10:03",
        "Shin-Yokohama": "10:14",
        "Odawara": "10:30",
        "Atami": "10:42",
        "Mishima": "10:50",
        "Shin-Fuji": "11:03",
        "Shizuoka": "11:18",
        "Kakegawa": "11:34",
        "Hamamatsu": "11:48",
        "Toyohashi": "12:04",
        "Mikawa-Anjo": "12:21",
        "Nagoya": "12:37",
        "Gifu-Hashima": "12:53",
        "Maibara": "13:10",
        "Kyoto": "13:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128401.html"
    },
    {
      "type": "Nozomi",
      "number": 143,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:00",
        "Shinagawa": "10:07",
        "Shin-Yokohama": "10:18",
        "Nagoya": "11:41",
        "Kyoto": "12:16",
        "Shin-Osaka": "12:32",
        "Shin-Kobe": "12:45",
        "Okayama": "13:18",
        "Hiroshima": "13:56",
        "Tokuyama": "14:19",
        "Kokura": "14:47",
        "Hakata": "15:03"
      },
      "arrivals": {
        "Shinagawa": "10:06",
        "Shin-Yokohama": "10:17",
        "Nagoya": "11:39",
        "Kyoto": "12:15",
        "Shin-Osaka": "12:30",
        "Shin-Kobe": "12:44",
        "Okayama": "13:17",
        "Hiroshima": "13:55",
        "Tokuyama": "14:18",
        "Kokura": "14:46"
      },
      "days": "0d3100000080020080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062791.html"
    },
    {
      "type": "Nozomi",
      "number": 143,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "10:00",
        "Shinagawa": "10:07",
        "Shin-Yokohama": "10:18",
        "Nagoya": "11:41",
        "Kyoto": "12:16",
        "Shin-Osaka": "12:32",
        "Shin-Kobe": "12:45",
        "Okayama": "13:18",
        "Hiroshima": "13:55"
      },
      "arrivals": {
        "Shinagawa": "10:06",
        "Shin-Yokohama": "10:17",
        "Nagoya": "11:39",
        "Kyoto": "12:15",
        "Shin-Osaka": "12:30",
        "Shin-Kobe": "12:44",
        "Okayama": "13:17"
      },
      "days": "02ce00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062781.html"
    },
    {
      "type": "Nozomi",
      "number": 251,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:00",
        "Shinagawa": "10:07",
        "Shin-Yokohama": "10:18",
        "Nagoya": "11:41",
        "Kyoto": "12:16",
        "Shin-Osaka": "12:30"
      },
      "arrivals": {
        "Shinagawa": "10:06",
        "Shin-Yokohama": "10:17",
        "Nagoya": "11:39",
        "Kyoto": "12:15"
      },
      "days": "f000ffffff7ffdff7fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/033641.html"
    },
    {
      "type": "Hikari",
      "number": 707,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "10:03",
        "Shinagawa": "10:10",
        "Shin-Yokohama": "10:21",
        "Atami": "10:40",
        "Shizuoka": "11:07",
        "Hamamatsu": "11:31",
        "Nagoya": "12:03",
        "Kyoto": "12:43",
        "Shin-Osaka": "12:59",
        "Shin-Kobe": "13:12",
        "Nishi-Akashi": "13:23",
        "Himeji": "13:36",
        "Aioi": "13:47",
        "Okayama": "14:02"
      },
      "arrivals": {
        "Shinagawa": "10:09",
        "Shin-Yokohama": "10:20",
        "Atami": "10:39",
        "Shizuoka": "11:02",
        "Hamamatsu": "11:27",
        "Nagoya": "12:01",
        "Kyoto": "12:37",
        "Shin-Osaka": "12:57",
        "Shin-Kobe": "13:11",
        "Nishi-Akashi": "13:19",
        "Himeji": "13:33",
        "Aioi": "13:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127901.html"
    },
    {
      "type": "Nozomi",
      "number": 355,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:09",
        "Shinagawa": "10:17",
        "Shin-Yokohama": "10:29",
        "Nagoya": "11:47",
        "Kyoto": "12:22",
        "Shin-Osaka": "12:36"
      },
      "arrivals": {
        "Shinagawa": "10:16",
        "Shin-Yokohama": "10:28",
        "Nagoya": "11:45",
        "Kyoto": "12:21"
      },
      "days": "9ffe18e0c9a35ffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026881.html"
    },
    {
      "type": "Nozomi",
      "number": 23,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:12",
        "Shinagawa": "10:19",
        "Shin-Yokohama": "10:31",
        "Nagoya": "11:49",
        "Kyoto": "12:25",
        "Shin-Osaka": "12:41",
        "Shin-Kobe": "12:54",
        "Okayama": "13:26",
        "Hiroshima": "14:03",
        "Shin-Yamaguchi": "14:34",
        "Kokura": "14:54",
        "Hakata": "15:09"
      },
      "arrivals": {
        "Shinagawa": "10:18",
        "Shin-Yokohama": "10:30",
        "Nagoya": "11:48",
        "Kyoto": "12:23",
        "Shin-Osaka": "12:39",
        "Shin-Kobe": "12:53",
        "Okayama": "13:25",
        "Hiroshima": "14:02",
        "Shin-Yamaguchi": "14:33",
        "Kokura": "14:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/009151.html"
    },
    {
      "type": "Nozomi",
      "number": 357,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:18",
        "Shinagawa": "10:25",
        "Shin-Yokohama": "10:37",
        "Nagoya": "11:55",
        "Kyoto": "12:31",
        "Shin-Osaka": "12:45"
      },
      "arrivals": {
        "Shinagawa": "10:24",
        "Shin-Yokohama": "10:36",
        "Nagoya": "11:54",
        "Kyoto": "12:29"
      },
      "days": "07f0100000010a0c00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026871.html"
    },
    {
      "type": "Nozomi",
      "number": 253,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:21",
        "Shinagawa": "10:28",
        "Shin-Yokohama": "10:39",
        "Nagoya": "11:58",
        "Kyoto": "12:33",
        "Shin-Osaka": "12:48"
      },
      "arrivals": {
        "Shinagawa": "10:27",
        "Shin-Yokohama": "10:38",
        "Nagoya": "11:56",
        "Kyoto": "12:32"
      },
      "days": "f000fffffffff7fbffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032531.html"
    },
    {
      "type": "Kodama",
      "number": 817,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "10:27",
        "Shinagawa": "10:34",
        "Shin-Yokohama": "10:45",
        "Odawara": "11:05",
        "Atami": "11:13",
        "Mishima": "11:24",
        "Shin-Fuji": "11:37",
        "Shizuoka": "11:53",
        "Kakegawa": "12:08",
        "Hamamatsu": "12:23",
        "Toyohashi": "12:39",
        "Mikawa-Anjo": "12:56",
        "Nagoya": "13:06"
      },
      "arrivals": {
        "Shinagawa": "10:33",
        "Shin-Yokohama": "10:44",
        "Odawara": "11:00",
        "Atami": "11:12",
        "Mishima": "11:20",
        "Shin-Fuji": "11:32",
        "Shizuoka": "11:48",
        "Kakegawa": "12:06",
        "Hamamatsu": "12:19",
        "Toyohashi": "12:34",
        "Mikawa-Anjo": "12:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128411.html"
    },
    {
      "type": "Nozomi",
      "number": 25,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:30",
        "Shinagawa": "10:37",
        "Shin-Yokohama": "10:48",
        "Nagoya": "12:10",
        "Kyoto": "12:46",
        "Shin-Osaka": "13:02",
        "Shin-Kobe": "13:15",
        "Okayama": "13:48",
        "Fukuyama": "14:04",
        "Hiroshima": "14:28",
        "Kokura": "15:14",
        "Hakata": "15:30"
      },
      "arrivals": {
        "Shinagawa": "10:36",
        "Shin-Yokohama": "10:47",
        "Nagoya": "12:09",
        "Kyoto": "12:44",
        "Shin-Osaka": "13:00",
        "Shin-Kobe": "13:14",
        "Okayama": "13:47",
        "Fukuyama": "14:03",
        "Hiroshima": "14:27",
        "Kokura": "15:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/005/009821.html"
    },
    {
      "type": "Hikari",
      "number": 639,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:33",
        "Shinagawa": "10:40",
        "Shin-Yokohama": "10:51",
        "Toyohashi": "12:00",
        "Nagoya": "12:21",
        "Gifu-Hashima": "12:35",
        "Maibara": "12:53",
        "Kyoto": "13:14",
        "Shin-Osaka": "13:27"
      },
      "arrivals": {
        "Shinagawa": "10:39",
        "Shin-Yokohama": "10:50",
        "Toyohashi": "11:55",
        "Nagoya": "12:19",
        "Gifu-Hashima": "12:30",
        "Maibara": "12:48",
        "Kyoto": "13:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062211.html"
    },
    {
      "type": "Nozomi",
      "number": 147,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:39",
        "Shinagawa": "10:46",
        "Shin-Yokohama": "10:58",
        "Nagoya": "12:16",
        "Kyoto": "12:52",
        "Shin-Osaka": "13:08",
        "Shin-Kobe": "13:21",
        "Okayama": "13:54",
        "Fukuyama": "14:10",
        "Hiroshima": "14:34",
        "Kokura": "15:23",
        "Hakata": "15:39"
      },
      "arrivals": {
        "Shinagawa": "10:45",
        "Shin-Yokohama": "10:57",
        "Nagoya": "12:15",
        "Kyoto": "12:50",
        "Shin-Osaka": "13:06",
        "Shin-Kobe": "13:20",
        "Okayama": "13:53",
        "Fukuyama": "14:09",
        "Hiroshima": "14:33",
        "Kokura": "15:22"
      },
      "days": "0fff10200106000e80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062831.html"
    },
    {
      "type": "Nozomi",
      "number": 147,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "10:39",
        "Shinagawa": "10:46",
        "Shin-Yokohama": "10:58",
        "Nagoya": "12:16",
        "Kyoto": "12:52",
        "Shin-Osaka": "13:08",
        "Shin-Kobe": "13:21",
        "Okayama": "13:54",
        "Fukuyama": "14:10",
        "Hiroshima": "14:33"
      },
      "arrivals": {
        "Shinagawa": "10:45",
        "Shin-Yokohama": "10:57",
        "Nagoya": "12:15",
        "Kyoto": "12:50",
        "Shin-Osaka": "13:06",
        "Shin-Kobe": "13:20",
        "Okayama": "13:53",
        "Fukuyama": "14:09"
      },
      "days": "000000800200000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062821.html"
    },
    {
      "type": "Nozomi",
      "number": 361,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:39",
        "Shinagawa": "10:46",
        "Shin-Yokohama": "10:58",
        "Nagoya": "12:16",
        "Kyoto": "12:52",
        "Shin-Osaka": "13:06"
      },
      "arrivals": {
        "Shinagawa": "10:45",
        "Shin-Yokohama": "10:57",
        "Nagoya": "12:15",
        "Kyoto": "12:50"
      },
      "days": "f000ef5ffcf9fff17c000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026851.html"
    },
    {
      "type": "Nozomi",
      "number": 365,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:45",
        "Shinagawa": "10:53",
        "Shin-Yokohama": "11:05",
        "Nagoya": "12:24",
        "Kyoto": "12:59",
        "Shin-Osaka": "13:12"
      },
      "arrivals": {
        "Shinagawa": "10:52",
        "Shin-Yokohama": "11:04",
        "Nagoya": "12:23",
        "Kyoto": "12:57"
      },
      "days": "001010000000020000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026831.html"
    },
    {
      "type": "Nozomi",
      "number": 67,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "10:48",
        "Shinagawa": "10:55",
        "Shin-Yokohama": "11:07",
        "Nagoya": "12:27",
        "Kyoto": "13:02",
        "Shin-Osaka": "13:17",
        "Shin-Kobe": "13:30",
        "Himeji": "13:46",
        "Okayama": "14:06",
        "Hiroshima": "14:42"
      },
      "arrivals": {
        "Shinagawa": "10:54",
        "Shin-Yokohama": "11:06",
        "Nagoya": "12:25",
        "Kyoto": "13:00",
        "Shin-Osaka": "13:15",
        "Shin-Kobe": "13:29",
        "Himeji": "13:45",
        "Okayama": "14:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089071.html"
    },
    {
      "type": "Nozomi",
      "number": 369,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:54",
        "Shinagawa": "11:01",
        "Shin-Yokohama": "11:13",
        "Nagoya": "12:35",
        "Kyoto": "13:11",
        "Shin-Osaka": "13:24"
      },
      "arrivals": {
        "Shinagawa": "11:00",
        "Shin-Yokohama": "11:12",
        "Nagoya": "12:34",
        "Kyoto": "13:09"
      },
      "days": "07e010000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026811.html"
    },
    {
      "type": "Kodama",
      "number": 819,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:57",
        "Shinagawa": "11:04",
        "Shin-Yokohama": "11:15",
        "Odawara": "11:35",
        "Atami": "11:43",
        "Mishima": "11:55",
        "Shin-Fuji": "12:08",
        "Shizuoka": "12:21",
        "Kakegawa": "12:36",
        "Hamamatsu": "12:51",
        "Toyohashi": "13:08",
        "Mikawa-Anjo": "13:25",
        "Nagoya": "13:43",
        "Gifu-Hashima": "13:58",
        "Maibara": "14:16",
        "Kyoto": "14:36",
        "Shin-Osaka": "14:51"
      },
      "arrivals": {
        "Shinagawa": "11:03",
        "Shin-Yokohama": "11:14",
        "Odawara": "11:30",
        "Atami": "11:42",
        "Mishima": "11:50",
        "Shin-Fuji": "12:03",
        "Shizuoka": "12:18",
        "Kakegawa": "12:34",
        "Hamamatsu": "12:46",
        "Toyohashi": "13:02",
        "Mikawa-Anjo": "13:21",
        "Nagoya": "13:37",
        "Gifu-Hashima": "13:53",
        "Maibara": "14:10",
        "Kyoto": "14:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128421.html"
    },
    {
      "type": "Nozomi",
      "number": 255,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:00",
        "Shinagawa": "11:07",
        "Shin-Yokohama": "11:18",
        "Nagoya": "12:41",
        "Kyoto": "13:16",
        "Shin-Osaka": "13:30"
      },
      "arrivals": {
        "Shinagawa": "11:06",
        "Shin-Yokohama": "11:17",
        "Nagoya": "12:39",
        "Kyoto": "13:15"
      },
      "days": "f811fffefffffefb7fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026261.html"
    },
    {
      "type": "Hikari",
      "number": 709,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "11:03",
        "Shinagawa": "11:10",
        "Shin-Yokohama": "11:21",
        "Mishima": "11:46",
        "Shizuoka": "12:07",
        "Hamamatsu": "12:31",
        "Nagoya": "13:03",
        "Kyoto": "13:43",
        "Shin-Osaka": "13:59",
        "Shin-Kobe": "14:12",
        "Nishi-Akashi": "14:23",
        "Himeji": "14:36",
        "Aioi": "14:47",
        "Okayama": "15:02"
      },
      "arrivals": {
        "Shinagawa": "11:09",
        "Shin-Yokohama": "11:20",
        "Mishima": "11:45",
        "Shizuoka": "12:02",
        "Hamamatsu": "12:27",
        "Nagoya": "13:01",
        "Kyoto": "13:37",
        "Shin-Osaka": "13:57",
        "Shin-Kobe": "14:11",
        "Nishi-Akashi": "14:19",
        "Himeji": "14:33",
        "Aioi": "14:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127911.html"
    },
    {
      "type": "Nozomi",
      "number": 371,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:09",
        "Shinagawa": "11:17",
        "Shin-Yokohama": "11:29",
        "Nagoya": "12:47",
        "Kyoto": "13:22",
        "Shin-Osaka": "13:36"
      },
      "arrivals": {
        "Shinagawa": "11:16",
        "Shin-Yokohama": "11:28",
        "Nagoya": "12:45",
        "Kyoto": "13:21"
      },
      "days": "1fff106001011a0e18000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026801.html"
    },
    {
      "type": "Nozomi",
      "number": 27,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:12",
        "Shinagawa": "11:19",
        "Shin-Yokohama": "11:31",
        "Nagoya": "12:49",
        "Kyoto": "13:25",
        "Shin-Osaka": "13:41",
        "Shin-Kobe": "13:54",
        "Okayama": "14:26",
        "Hiroshima": "15:03",
        "Shin-Yamaguchi": "15:34",
        "Kokura": "15:54",
        "Hakata": "16:09"
      },
      "arrivals": {
        "Shinagawa": "11:18",
        "Shin-Yokohama": "11:30",
        "Nagoya": "12:48",
        "Kyoto": "13:23",
        "Shin-Osaka": "13:39",
        "Shin-Kobe": "13:53",
        "Okayama": "14:25",
        "Hiroshima": "15:02",
        "Shin-Yamaguchi": "15:33",
        "Kokura": "15:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023461.html"
    },
    {
      "type": "Nozomi",
      "number": 373,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:18",
        "Shinagawa": "11:25",
        "Shin-Yokohama": "11:37",
        "Nagoya": "12:55",
        "Kyoto": "13:31",
        "Shin-Osaka": "13:45"
      },
      "arrivals": {
        "Shinagawa": "11:24",
        "Shin-Yokohama": "11:36",
        "Nagoya": "12:54",
        "Kyoto": "13:29"
      },
      "days": "fffeb7fef943dffffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026791.html"
    },
    {
      "type": "Nozomi",
      "number": 375,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:21",
        "Shinagawa": "11:28",
        "Shin-Yokohama": "11:39",
        "Nagoya": "12:58",
        "Kyoto": "13:33",
        "Shin-Osaka": "13:48"
      },
      "arrivals": {
        "Shinagawa": "11:27",
        "Shin-Yokohama": "11:38",
        "Nagoya": "12:56",
        "Kyoto": "13:32"
      },
      "days": "000000000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026781.html"
    },
    {
      "type": "Kodama",
      "number": 821,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "11:27",
        "Shinagawa": "11:34",
        "Shin-Yokohama": "11:45",
        "Odawara": "12:02",
        "Atami": "12:10",
        "Mishima": "12:22",
        "Shin-Fuji": "12:37",
        "Shizuoka": "12:52",
        "Kakegawa": "13:08",
        "Hamamatsu": "13:23",
        "Toyohashi": "13:39",
        "Mikawa-Anjo": "13:56",
        "Nagoya": "14:06"
      },
      "arrivals": {
        "Shinagawa": "11:33",
        "Shin-Yokohama": "11:44",
        "Odawara": "12:00",
        "Atami": "12:10",
        "Mishima": "12:17",
        "Shin-Fuji": "12:31",
        "Shizuoka": "12:47",
        "Kakegawa": "13:06",
        "Hamamatsu": "13:19",
        "Toyohashi": "13:35",
        "Mikawa-Anjo": "13:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128431.html"
    },
    {
      "type": "Nozomi",
      "number": 29,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:30",
        "Shinagawa": "11:37",
        "Shin-Yokohama": "11:48",
        "Nagoya": "13:10",
        "Kyoto": "13:46",
        "Shin-Osaka": "14:02",
        "Shin-Kobe": "14:15",
        "Okayama": "14:47",
        "Fukuyama": "15:04",
        "Hiroshima": "15:28",
        "Kokura": "16:14",
        "Hakata": "16:30"
      },
      "arrivals": {
        "Shinagawa": "11:36",
        "Shin-Yokohama": "11:47",
        "Nagoya": "13:09",
        "Kyoto": "13:44",
        "Shin-Osaka": "14:00",
        "Shin-Kobe": "14:14",
        "Okayama": "14:46",
        "Fukuyama": "15:03",
        "Hiroshima": "15:27",
        "Kokura": "16:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019841.html"
    },
    {
      "type": "Hikari",
      "number": 641,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:33",
        "Shinagawa": "11:40",
        "Shin-Yokohama": "11:51",
        "Odawara": "12:07",
        "Nagoya": "13:19",
        "Gifu-Hashima": "13:35",
        "Maibara": "13:53",
        "Kyoto": "14:13",
        "Shin-Osaka": "14:27"
      },
      "arrivals": {
        "Shinagawa": "11:39",
        "Shin-Yokohama": "11:50",
        "Odawara": "12:06",
        "Nagoya": "13:14",
        "Gifu-Hashima": "13:29",
        "Maibara": "13:47",
        "Kyoto": "14:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026601.html"
    },
    {
      "type": "Nozomi",
      "number": 155,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:39",
        "Shinagawa": "11:46",
        "Shin-Yokohama": "11:58",
        "Nagoya": "13:17",
        "Kyoto": "13:52",
        "Shin-Osaka": "14:08",
        "Shin-Kobe": "14:21",
        "Okayama": "14:54",
        "Fukuyama": "15:10",
        "Hiroshima": "15:34",
        "Kokura": "16:23",
        "Hakata": "16:39"
      },
      "arrivals": {
        "Shinagawa": "11:45",
        "Shin-Yokohama": "11:57",
        "Nagoya": "13:16",
        "Kyoto": "13:51",
        "Shin-Osaka": "14:06",
        "Shin-Kobe": "14:20",
        "Okayama": "14:53",
        "Fukuyama": "15:09",
        "Hiroshima": "15:33",
        "Kokura": "16:22"
      },
      "days": "0fff04000000800e00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114601.html"
    },
    {
      "type": "Nozomi",
      "number": 379,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:39",
        "Shinagawa": "11:46",
        "Shin-Yokohama": "11:58",
        "Nagoya": "13:17",
        "Kyoto": "13:52",
        "Shin-Osaka": "14:06"
      },
      "arrivals": {
        "Shinagawa": "11:45",
        "Shin-Yokohama": "11:57",
        "Nagoya": "13:16",
        "Kyoto": "13:51"
      },
      "days": "f000fbffffff7ff1fc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026761.html"
    },
    {
      "type": "Nozomi",
      "number": 69,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "11:48",
        "Shinagawa": "11:55",
        "Shin-Yokohama": "12:07",
        "Nagoya": "13:26",
        "Kyoto": "14:02",
        "Shin-Osaka": "14:17",
        "Shin-Kobe": "14:30",
        "Himeji": "14:46",
        "Okayama": "15:06",
        "Hiroshima": "15:42"
      },
      "arrivals": {
        "Shinagawa": "11:54",
        "Shin-Yokohama": "12:06",
        "Nagoya": "13:25",
        "Kyoto": "14:00",
        "Shin-Osaka": "14:15",
        "Shin-Kobe": "14:29",
        "Himeji": "14:45",
        "Okayama": "15:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089081.html"
    },
    {
      "type": "Nozomi",
      "number": 383,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:51",
        "Shinagawa": "11:59",
        "Shin-Yokohama": "12:10",
        "Nagoya": "13:32",
        "Kyoto": "14:07",
        "Shin-Osaka": "14:21"
      },
      "arrivals": {
        "Shinagawa": "11:58",
        "Shin-Yokohama": "12:09",
        "Nagoya": "13:31",
        "Kyoto": "14:06"
      },
      "days": "8ff4100000000b87c0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026741.html"
    },
    {
      "type": "Nozomi",
      "number": 385,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:54",
        "Shinagawa": "12:01",
        "Shin-Yokohama": "12:13",
        "Nagoya": "13:35",
        "Kyoto": "14:11",
        "Shin-Osaka": "14:24"
      },
      "arrivals": {
        "Shinagawa": "12:00",
        "Shin-Yokohama": "12:12",
        "Nagoya": "13:33",
        "Kyoto": "14:09"
      },
      "days": "07e800000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026721.html"
    },
    {
      "type": "Kodama",
      "number": 823,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:57",
        "Shinagawa": "12:04",
        "Shin-Yokohama": "12:15",
        "Odawara": "12:35",
        "Atami": "12:43",
        "Mishima": "12:55",
        "Shin-Fuji": "13:08",
        "Shizuoka": "13:21",
        "Kakegawa": "13:38",
        "Hamamatsu": "13:51",
        "Toyohashi": "14:08",
        "Mikawa-Anjo": "14:25",
        "Nagoya": "14:43",
        "Gifu-Hashima": "14:58",
        "Maibara": "15:16",
        "Kyoto": "15:36",
        "Shin-Osaka": "15:51"
      },
      "arrivals": {
        "Shinagawa": "12:03",
        "Shin-Yokohama": "12:14",
        "Odawara": "12:30",
        "Atami": "12:42",
        "Mishima": "12:50",
        "Shin-Fuji": "13:03",
        "Shizuoka": "13:18",
        "Kakegawa": "13:34",
        "Hamamatsu": "13:49",
        "Toyohashi": "14:02",
        "Mikawa-Anjo": "14:21",
        "Nagoya": "14:37",
        "Gifu-Hashima": "14:53",
        "Maibara": "15:10",
        "Kyoto": "15:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128441.html"
    },
    {
      "type": "Nozomi",
      "number": 257,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:00",
        "Shinagawa": "12:07",
        "Shin-Yokohama": "12:18",
        "Nagoya": "13:41",
        "Kyoto": "14:16",
        "Shin-Osaka": "14:30"
      },
      "arrivals": {
        "Shinagawa": "12:06",
        "Shin-Yokohama": "12:17",
        "Nagoya": "13:39",
        "Kyoto": "14:15"
      },
      "days": "f111fffffffffeff7fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/035/038101.html"
    },
    {
      "type": "Hikari",
      "number": 711,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "12:03",
        "Shinagawa": "12:10",
        "Shin-Yokohama": "12:21",
        "Shizuoka": "13:07",
        "Hamamatsu": "13:31",
        "Nagoya": "14:03",
        "Kyoto": "14:43",
        "Shin-Osaka": "14:59",
        "Shin-Kobe": "15:12",
        "Nishi-Akashi": "15:23",
        "Himeji": "15:36",
        "Aioi": "15:47",
        "Okayama": "16:02"
      },
      "arrivals": {
        "Shinagawa": "12:09",
        "Shin-Yokohama": "12:20",
        "Shizuoka": "13:02",
        "Hamamatsu": "13:27",
        "Nagoya": "14:01",
        "Kyoto": "14:37",
        "Shin-Osaka": "14:57",
        "Shin-Kobe": "15:11",
        "Nishi-Akashi": "15:19",
        "Himeji": "15:33",
        "Aioi": "15:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127921.html"
    },
    {
      "type": "Nozomi",
      "number": 31,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:12",
        "Shinagawa": "12:19",
        "Shin-Yokohama": "12:31",
        "Nagoya": "13:49",
        "Kyoto": "14:25",
        "Shin-Osaka": "14:41",
        "Shin-Kobe": "14:54",
        "Okayama": "15:26",
        "Hiroshima": "16:03",
        "Shin-Yamaguchi": "16:34",
        "Kokura": "16:54",
        "Hakata": "17:09"
      },
      "arrivals": {
        "Shinagawa": "12:18",
        "Shin-Yokohama": "12:30",
        "Nagoya": "13:48",
        "Kyoto": "14:23",
        "Shin-Osaka": "14:39",
        "Shin-Kobe": "14:53",
        "Okayama": "15:25",
        "Hiroshima": "16:02",
        "Shin-Yamaguchi": "16:33",
        "Kokura": "16:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019851.html"
    },
    {
      "type": "Nozomi",
      "number": 389,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:18",
        "Shinagawa": "12:25",
        "Shin-Yokohama": "12:37",
        "Nagoya": "13:55",
        "Kyoto": "14:31",
        "Shin-Osaka": "14:45"
      },
      "arrivals": {
        "Shinagawa": "12:24",
        "Shin-Yokohama": "12:36",
        "Nagoya": "13:54",
        "Kyoto": "14:29"
      },
      "days": "8fff040000408b04c4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026681.html"
    },
    {
      "type": "Nozomi",
      "number": 393,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:24",
        "Shinagawa": "12:31",
        "Shin-Yokohama": "12:43",
        "Nagoya": "14:05",
        "Kyoto": "14:41",
        "Shin-Osaka": "14:54"
      },
      "arrivals": {
        "Shinagawa": "12:30",
        "Shin-Yokohama": "12:42",
        "Nagoya": "14:04",
        "Kyoto": "14:39"
      },
      "days": "effe10f2e183dfbff8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026651.html"
    },
    {
      "type": "Kodama",
      "number": 825,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "12:27",
        "Shinagawa": "12:34",
        "Shin-Yokohama": "12:45",
        "Odawara": "13:05",
        "Atami": "13:13",
        "Mishima": "13:25",
        "Shin-Fuji": "13:37",
        "Shizuoka": "13:52",
        "Kakegawa": "14:08",
        "Hamamatsu": "14:23",
        "Toyohashi": "14:39",
        "Mikawa-Anjo": "14:56",
        "Nagoya": "15:06"
      },
      "arrivals": {
        "Shinagawa": "12:33",
        "Shin-Yokohama": "12:44",
        "Odawara": "13:00",
        "Atami": "13:12",
        "Mishima": "13:20",
        "Shin-Fuji": "13:34",
        "Shizuoka": "13:47",
        "Kakegawa": "14:06",
        "Hamamatsu": "14:19",
        "Toyohashi": "14:35",
        "Mikawa-Anjo": "14:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128451.html"
    },
    {
      "type": "Nozomi",
      "number": 33,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:30",
        "Shinagawa": "12:37",
        "Shin-Yokohama": "12:48",
        "Nagoya": "14:10",
        "Kyoto": "14:46",
        "Shin-Osaka": "15:02",
        "Shin-Kobe": "15:15",
        "Okayama": "15:47",
        "Fukuyama": "16:04",
        "Hiroshima": "16:28",
        "Kokura": "17:14",
        "Hakata": "17:30"
      },
      "arrivals": {
        "Shinagawa": "12:36",
        "Shin-Yokohama": "12:47",
        "Nagoya": "14:09",
        "Kyoto": "14:44",
        "Shin-Osaka": "15:00",
        "Shin-Kobe": "15:14",
        "Okayama": "15:46",
        "Fukuyama": "16:03",
        "Hiroshima": "16:27",
        "Kokura": "17:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/015/019861.html"
    },
    {
      "type": "Hikari",
      "number": 643,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:33",
        "Shinagawa": "12:40",
        "Shin-Yokohama": "12:51",
        "Toyohashi": "13:54",
        "Nagoya": "14:19",
        "Gifu-Hashima": "14:35",
        "Maibara": "14:53",
        "Kyoto": "15:13",
        "Shin-Osaka": "15:27"
      },
      "arrivals": {
        "Shinagawa": "12:39",
        "Shin-Yokohama": "12:50",
        "Toyohashi": "13:53",
        "Nagoya": "14:14",
        "Gifu-Hashima": "14:29",
        "Maibara": "14:47",
        "Kyoto": "15:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062241.html"
    },
    {
      "type": "Nozomi",
      "number": 163,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:39",
        "Shinagawa": "12:46",
        "Shin-Yokohama": "12:58",
        "Nagoya": "14:17",
        "Kyoto": "14:52",
        "Shin-Osaka": "15:08",
        "Shin-Kobe": "15:21",
        "Okayama": "15:54",
        "Fukuyama": "16:10",
        "Hiroshima": "16:34",
        "Kokura": "17:23",
        "Hakata": "17:39"
      },
      "arrivals": {
        "Shinagawa": "12:45",
        "Shin-Yokohama": "12:57",
        "Nagoya": "14:16",
        "Kyoto": "14:51",
        "Shin-Osaka": "15:06",
        "Shin-Kobe": "15:20",
        "Okayama": "15:53",
        "Fukuyama": "16:09",
        "Hiroshima": "16:33",
        "Kokura": "17:22"
      },
      "days": "0fef00000000000004000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034231.html"
    },
    {
      "type": "Nozomi",
      "number": 163,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "12:39",
        "Shinagawa": "12:46",
        "Shin-Yokohama": "12:58",
        "Nagoya": "14:17",
        "Kyoto": "14:52",
        "Shin-Osaka": "15:08",
        "Shin-Kobe": "15:21",
        "Okayama": "15:54",
        "Fukuyama": "16:10",
        "Hiroshima": "16:33"
      },
      "arrivals": {
        "Shinagawa": "12:45",
        "Shin-Yokohama": "12:57",
        "Nagoya": "14:16",
        "Kyoto": "14:51",
        "Shin-Osaka": "15:06",
        "Shin-Kobe": "15:20",
        "Okayama": "15:53",
        "Fukuyama": "16:09"
      },
      "days": "000034400040010a00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/030951.html"
    },
    {
      "type": "Nozomi",
      "number": 397,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:42",
        "Shinagawa": "12:49",
        "Shin-Yokohama": "13:00",
        "Nagoya": "14:23",
        "Kyoto": "14:59",
        "Shin-Osaka": "15:12"
      },
      "arrivals": {
        "Shinagawa": "12:48",
        "Shin-Yokohama": "12:59",
        "Nagoya": "14:22",
        "Kyoto": "14:57"
      },
      "days": "f800cbbfffbf7ef5f8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026631.html"
    },
    {
      "type": "Nozomi",
      "number": 71,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "12:48",
        "Shinagawa": "12:55",
        "Shin-Yokohama": "13:07",
        "Nagoya": "14:26",
        "Kyoto": "15:02",
        "Shin-Osaka": "15:17",
        "Shin-Kobe": "15:30",
        "Himeji": "15:46",
        "Okayama": "16:06",
        "Hiroshima": "16:42"
      },
      "arrivals": {
        "Shinagawa": "12:54",
        "Shin-Yokohama": "13:06",
        "Nagoya": "14:25",
        "Kyoto": "15:00",
        "Shin-Osaka": "15:15",
        "Shin-Kobe": "15:29",
        "Himeji": "15:45",
        "Okayama": "16:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089091.html"
    },
    {
      "type": "Nozomi",
      "number": 399,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:51",
        "Shinagawa": "12:59",
        "Shin-Yokohama": "13:10",
        "Nagoya": "14:32",
        "Kyoto": "15:07",
        "Shin-Osaka": "15:21"
      },
      "arrivals": {
        "Shinagawa": "12:58",
        "Shin-Yokohama": "13:09",
        "Nagoya": "14:31",
        "Kyoto": "15:06"
      },
      "days": "0fff14400000090e00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026541.html"
    },
    {
      "type": "Kodama",
      "number": 827,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:57",
        "Shinagawa": "13:04",
        "Shin-Yokohama": "13:15",
        "Odawara": "13:35",
        "Atami": "13:43",
        "Mishima": "13:55",
        "Shin-Fuji": "14:08",
        "Shizuoka": "14:21",
        "Kakegawa": "14:36",
        "Hamamatsu": "14:51",
        "Toyohashi": "15:08",
        "Mikawa-Anjo": "15:25",
        "Nagoya": "15:43",
        "Gifu-Hashima": "15:58",
        "Maibara": "16:16",
        "Kyoto": "16:36",
        "Shin-Osaka": "16:51"
      },
      "arrivals": {
        "Shinagawa": "13:03",
        "Shin-Yokohama": "13:14",
        "Odawara": "13:30",
        "Atami": "13:42",
        "Mishima": "13:50",
        "Shin-Fuji": "14:03",
        "Shizuoka": "14:18",
        "Kakegawa": "14:34",
        "Hamamatsu": "14:46",
        "Toyohashi": "15:02",
        "Mikawa-Anjo": "15:21",
        "Nagoya": "15:37",
        "Gifu-Hashima": "15:53",
        "Maibara": "16:10",
        "Kyoto": "16:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128461.html"
    },
    {
      "type": "Nozomi",
      "number": 259,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:00",
        "Shinagawa": "13:07",
        "Shin-Yokohama": "13:18",
        "Nagoya": "14:41",
        "Kyoto": "15:16",
        "Shin-Osaka": "15:30"
      },
      "arrivals": {
        "Shinagawa": "13:06",
        "Shin-Yokohama": "13:17",
        "Nagoya": "14:39",
        "Kyoto": "15:15"
      },
      "days": "f811ffffdffffeff7fffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026241.html"
    },
    {
      "type": "Hikari",
      "number": 713,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "13:03",
        "Shinagawa": "13:10",
        "Shin-Yokohama": "13:21",
        "Mishima": "13:46",
        "Shizuoka": "14:07",
        "Hamamatsu": "14:31",
        "Nagoya": "15:03",
        "Kyoto": "15:43",
        "Shin-Osaka": "15:59",
        "Shin-Kobe": "16:12",
        "Nishi-Akashi": "16:23",
        "Himeji": "16:36",
        "Aioi": "16:47",
        "Okayama": "17:02"
      },
      "arrivals": {
        "Shinagawa": "13:09",
        "Shin-Yokohama": "13:20",
        "Mishima": "13:45",
        "Shizuoka": "14:02",
        "Hamamatsu": "14:27",
        "Nagoya": "15:01",
        "Kyoto": "15:37",
        "Shin-Osaka": "15:57",
        "Shin-Kobe": "16:11",
        "Nishi-Akashi": "16:19",
        "Himeji": "16:33",
        "Aioi": "16:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127931.html"
    },
    {
      "type": "Nozomi",
      "number": 403,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:09",
        "Shinagawa": "13:17",
        "Shin-Yokohama": "13:29",
        "Nagoya": "14:47",
        "Kyoto": "15:22",
        "Shin-Osaka": "15:36"
      },
      "arrivals": {
        "Shinagawa": "13:16",
        "Shin-Yokohama": "13:28",
        "Nagoya": "14:45",
        "Kyoto": "15:21"
      },
      "days": "0fff04008000998c84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026521.html"
    },
    {
      "type": "Nozomi",
      "number": 35,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "13:12",
        "Shinagawa": "13:19",
        "Shin-Yokohama": "13:31",
        "Nagoya": "14:49",
        "Kyoto": "15:25",
        "Shin-Osaka": "15:41",
        "Shin-Kobe": "15:54",
        "Okayama": "16:26",
        "Hiroshima": "17:03",
        "Shin-Yamaguchi": "17:34",
        "Kokura": "17:54",
        "Hakata": "18:09"
      },
      "arrivals": {
        "Shinagawa": "13:18",
        "Shin-Yokohama": "13:30",
        "Nagoya": "14:48",
        "Kyoto": "15:23",
        "Shin-Osaka": "15:39",
        "Shin-Kobe": "15:53",
        "Okayama": "16:25",
        "Hiroshima": "17:02",
        "Shin-Yamaguchi": "17:33",
        "Kokura": "17:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023451.html"
    },
    {
      "type": "Nozomi",
      "number": 169,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "13:21",
        "Shinagawa": "13:28",
        "Shin-Yokohama": "13:39",
        "Nagoya": "14:58",
        "Kyoto": "15:33",
        "Shin-Osaka": "15:50",
        "Shin-Kobe": "16:03",
        "Okayama": "16:36",
        "Hiroshima": "17:11"
      },
      "arrivals": {
        "Shinagawa": "13:27",
        "Shin-Yokohama": "13:38",
        "Nagoya": "14:56",
        "Kyoto": "15:32",
        "Shin-Osaka": "15:48",
        "Shin-Kobe": "16:02",
        "Okayama": "16:35"
      },
      "days": "0fff00008000000404000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031611.html"
    },
    {
      "type": "Nozomi",
      "number": 407,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:21",
        "Shinagawa": "13:28",
        "Shin-Yokohama": "13:39",
        "Nagoya": "14:58",
        "Kyoto": "15:33",
        "Shin-Osaka": "15:48"
      },
      "arrivals": {
        "Shinagawa": "13:27",
        "Shin-Yokohama": "13:38",
        "Nagoya": "14:56",
        "Kyoto": "15:32"
      },
      "days": "f000ffff7feffffbf8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026501.html"
    },
    {
      "type": "Kodama",
      "number": 829,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "13:27",
        "Shinagawa": "13:34",
        "Shin-Yokohama": "13:45",
        "Odawara": "14:02",
        "Atami": "14:10",
        "Mishima": "14:22",
        "Shin-Fuji": "14:37",
        "Shizuoka": "14:52",
        "Kakegawa": "15:08",
        "Hamamatsu": "15:23",
        "Toyohashi": "15:39",
        "Mikawa-Anjo": "15:56",
        "Nagoya": "16:06"
      },
      "arrivals": {
        "Shinagawa": "13:33",
        "Shin-Yokohama": "13:44",
        "Odawara": "14:00",
        "Atami": "14:10",
        "Mishima": "14:17",
        "Shin-Fuji": "14:31",
        "Shizuoka": "14:47",
        "Kakegawa": "15:06",
        "Hamamatsu": "15:19",
        "Toyohashi": "15:35",
        "Mikawa-Anjo": "15:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128471.html"
    },
    {
      "type": "Nozomi",
      "number": 37,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "13:30",
        "Shinagawa": "13:37",
        "Shin-Yokohama": "13:48",
        "Nagoya": "15:10",
        "Kyoto": "15:46",
        "Shin-Osaka": "16:02",
        "Shin-Kobe": "16:15",
        "Okayama": "16:47",
        "Fukuyama": "17:04",
        "Hiroshima": "17:28",
        "Kokura": "18:14",
        "Hakata": "18:30"
      },
      "arrivals": {
        "Shinagawa": "13:36",
        "Shin-Yokohama": "13:47",
        "Nagoya": "15:09",
        "Kyoto": "15:44",
        "Shin-Osaka": "16:00",
        "Shin-Kobe": "16:14",
        "Okayama": "16:46",
        "Fukuyama": "17:03",
        "Hiroshima": "17:27",
        "Kokura": "18:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023441.html"
    },
    {
      "type": "Hikari",
      "number": 645,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:33",
        "Shinagawa": "13:40",
        "Shin-Yokohama": "13:51",
        "Odawara": "14:07",
        "Nagoya": "15:19",
        "Gifu-Hashima": "15:35",
        "Maibara": "15:53",
        "Kyoto": "16:13",
        "Shin-Osaka": "16:27"
      },
      "arrivals": {
        "Shinagawa": "13:39",
        "Shin-Yokohama": "13:50",
        "Odawara": "14:06",
        "Nagoya": "15:14",
        "Gifu-Hashima": "15:29",
        "Maibara": "15:47",
        "Kyoto": "16:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026591.html"
    },
    {
      "type": "Nozomi",
      "number": 173,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "13:42",
        "Shinagawa": "13:49",
        "Shin-Yokohama": "14:00",
        "Nagoya": "15:23",
        "Kyoto": "15:59",
        "Shin-Osaka": "16:14",
        "Shin-Kobe": "16:27",
        "Okayama": "16:59",
        "Hiroshima": "17:38",
        "Shin-Yamaguchi": "18:09",
        "Kokura": "18:29",
        "Hakata": "18:45"
      },
      "arrivals": {
        "Shinagawa": "13:48",
        "Shin-Yokohama": "13:59",
        "Nagoya": "15:22",
        "Kyoto": "15:57",
        "Shin-Osaka": "16:12",
        "Shin-Kobe": "16:26",
        "Okayama": "16:58",
        "Hiroshima": "17:37",
        "Shin-Yamaguchi": "18:08",
        "Kokura": "18:28"
      },
      "days": "066c04000000800284000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026931.html"
    },
    {
      "type": "Nozomi",
      "number": 173,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "13:42",
        "Shinagawa": "13:49",
        "Shin-Yokohama": "14:00",
        "Nagoya": "15:23",
        "Kyoto": "15:59",
        "Shin-Osaka": "16:14",
        "Shin-Kobe": "16:27",
        "Okayama": "16:59",
        "Hiroshima": "17:37"
      },
      "arrivals": {
        "Shinagawa": "13:48",
        "Shin-Yokohama": "13:59",
        "Nagoya": "15:22",
        "Kyoto": "15:57",
        "Shin-Osaka": "16:12",
        "Shin-Kobe": "16:26",
        "Okayama": "16:58"
      },
      "days": "098300000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047731.html"
    },
    {
      "type": "Nozomi",
      "number": 413,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:42",
        "Shinagawa": "13:49",
        "Shin-Yokohama": "14:00",
        "Nagoya": "15:23",
        "Kyoto": "15:59",
        "Shin-Osaka": "16:12"
      },
      "arrivals": {
        "Shinagawa": "13:48",
        "Shin-Yokohama": "13:59",
        "Nagoya": "15:22",
        "Kyoto": "15:57"
      },
      "days": "f0101060e1021f9d70000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031631.html"
    },
    {
      "type": "Nozomi",
      "number": 73,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "13:48",
        "Shinagawa": "13:55",
        "Shin-Yokohama": "14:07",
        "Nagoya": "15:26",
        "Kyoto": "16:02",
        "Shin-Osaka": "16:17",
        "Shin-Kobe": "16:30",
        "Himeji": "16:46",
        "Okayama": "17:06",
        "Hiroshima": "17:42"
      },
      "arrivals": {
        "Shinagawa": "13:54",
        "Shin-Yokohama": "14:06",
        "Nagoya": "15:25",
        "Kyoto": "16:00",
        "Shin-Osaka": "16:15",
        "Shin-Kobe": "16:29",
        "Himeji": "16:45",
        "Okayama": "17:05"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089101.html"
    },
    {
      "type": "Nozomi",
      "number": 417,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:54",
        "Shinagawa": "14:01",
        "Shin-Yokohama": "14:13",
        "Nagoya": "15:35",
        "Kyoto": "16:11",
        "Shin-Osaka": "16:24"
      },
      "arrivals": {
        "Shinagawa": "14:00",
        "Shin-Yokohama": "14:12",
        "Nagoya": "15:33",
        "Kyoto": "16:09"
      },
      "days": "07ee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032561.html"
    },
    {
      "type": "Kodama",
      "number": 831,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:57",
        "Shinagawa": "14:04",
        "Shin-Yokohama": "14:15",
        "Odawara": "14:35",
        "Atami": "14:43",
        "Mishima": "14:55",
        "Shin-Fuji": "15:08",
        "Shizuoka": "15:21",
        "Kakegawa": "15:38",
        "Hamamatsu": "15:51",
        "Toyohashi": "16:08",
        "Mikawa-Anjo": "16:25",
        "Nagoya": "16:43",
        "Gifu-Hashima": "16:58",
        "Maibara": "17:16",
        "Kyoto": "17:36",
        "Shin-Osaka": "17:51"
      },
      "arrivals": {
        "Shinagawa": "14:03",
        "Shin-Yokohama": "14:14",
        "Odawara": "14:30",
        "Atami": "14:42",
        "Mishima": "14:50",
        "Shin-Fuji": "15:03",
        "Shizuoka": "15:18",
        "Kakegawa": "15:34",
        "Hamamatsu": "15:49",
        "Toyohashi": "16:02",
        "Mikawa-Anjo": "16:21",
        "Nagoya": "16:37",
        "Gifu-Hashima": "16:53",
        "Maibara": "17:10",
        "Kyoto": "17:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128481.html"
    },
    {
      "type": "Nozomi",
      "number": 261,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:00",
        "Shinagawa": "14:07",
        "Shin-Yokohama": "14:18",
        "Nagoya": "15:41",
        "Kyoto": "16:16",
        "Shin-Osaka": "16:30"
      },
      "arrivals": {
        "Shinagawa": "14:06",
        "Shin-Yokohama": "14:17",
        "Nagoya": "15:39",
        "Kyoto": "16:15"
      },
      "days": "ffd1ffffdfbfeeffffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026231.html"
    },
    {
      "type": "Hikari",
      "number": 715,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "14:03",
        "Shinagawa": "14:10",
        "Shin-Yokohama": "14:21",
        "Shizuoka": "15:07",
        "Hamamatsu": "15:31",
        "Nagoya": "16:03",
        "Kyoto": "16:43",
        "Shin-Osaka": "16:59",
        "Shin-Kobe": "17:12",
        "Nishi-Akashi": "17:23",
        "Himeji": "17:36",
        "Aioi": "17:47",
        "Okayama": "18:02"
      },
      "arrivals": {
        "Shinagawa": "14:09",
        "Shin-Yokohama": "14:20",
        "Shizuoka": "15:02",
        "Hamamatsu": "15:27",
        "Nagoya": "16:01",
        "Kyoto": "16:37",
        "Shin-Osaka": "16:57",
        "Shin-Kobe": "17:11",
        "Nishi-Akashi": "17:19",
        "Himeji": "17:33",
        "Aioi": "17:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127941.html"
    },
    {
      "type": "Nozomi",
      "number": 419,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:09",
        "Shinagawa": "14:17",
        "Shin-Yokohama": "14:29",
        "Nagoya": "15:47",
        "Kyoto": "16:22",
        "Shin-Osaka": "16:36"
      },
      "arrivals": {
        "Shinagawa": "14:16",
        "Shin-Yokohama": "14:28",
        "Nagoya": "15:45",
        "Kyoto": "16:21"
      },
      "days": "06ec04008000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032551.html"
    },
    {
      "type": "Nozomi",
      "number": 39,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:12",
        "Shinagawa": "14:19",
        "Shin-Yokohama": "14:31",
        "Nagoya": "15:49",
        "Kyoto": "16:25",
        "Shin-Osaka": "16:41",
        "Shin-Kobe": "16:54",
        "Okayama": "17:26",
        "Hiroshima": "18:03",
        "Shin-Yamaguchi": "18:34",
        "Kokura": "18:54",
        "Hakata": "19:09"
      },
      "arrivals": {
        "Shinagawa": "14:18",
        "Shin-Yokohama": "14:30",
        "Nagoya": "15:48",
        "Kyoto": "16:23",
        "Shin-Osaka": "16:39",
        "Shin-Kobe": "16:53",
        "Okayama": "17:25",
        "Hiroshima": "18:02",
        "Shin-Yamaguchi": "18:33",
        "Kokura": "18:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023431.html"
    },
    {
      "type": "Nozomi",
      "number": 421,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:18",
        "Shinagawa": "14:25",
        "Shin-Yokohama": "14:37",
        "Nagoya": "15:55",
        "Kyoto": "16:31",
        "Shin-Osaka": "16:45"
      },
      "arrivals": {
        "Shinagawa": "14:24",
        "Shin-Yokohama": "14:36",
        "Nagoya": "15:54",
        "Kyoto": "16:29"
      },
      "days": "1fe4001021428b01c0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032541.html"
    },
    {
      "type": "Nozomi",
      "number": 177,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:21",
        "Shinagawa": "14:28",
        "Shin-Yokohama": "14:39",
        "Nagoya": "15:58",
        "Kyoto": "16:33",
        "Shin-Osaka": "16:50",
        "Shin-Kobe": "17:03",
        "Okayama": "17:36",
        "Hiroshima": "18:12",
        "Shin-Yamaguchi": "18:43",
        "Kokura": "19:03",
        "Hakata": "19:18"
      },
      "arrivals": {
        "Shinagawa": "14:27",
        "Shin-Yokohama": "14:38",
        "Nagoya": "15:56",
        "Kyoto": "16:32",
        "Shin-Osaka": "16:48",
        "Shin-Kobe": "17:02",
        "Okayama": "17:35",
        "Hiroshima": "18:11",
        "Shin-Yamaguchi": "18:42",
        "Kokura": "19:02"
      },
      "days": "03df04408000010e14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062891.html"
    },
    {
      "type": "Nozomi",
      "number": 177,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "14:21",
        "Shinagawa": "14:28",
        "Shin-Yokohama": "14:39",
        "Nagoya": "15:58",
        "Kyoto": "16:33",
        "Shin-Osaka": "16:50",
        "Shin-Kobe": "17:03",
        "Okayama": "17:36",
        "Hiroshima": "18:11"
      },
      "arrivals": {
        "Shinagawa": "14:27",
        "Shin-Yokohama": "14:38",
        "Nagoya": "15:56",
        "Kyoto": "16:32",
        "Shin-Osaka": "16:48",
        "Shin-Kobe": "17:02",
        "Okayama": "17:35"
      },
      "days": "0c2000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114711.html"
    },
    {
      "type": "Nozomi",
      "number": 425,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:24",
        "Shinagawa": "14:31",
        "Shin-Yokohama": "14:43",
        "Nagoya": "16:05",
        "Kyoto": "16:41",
        "Shin-Osaka": "16:54"
      },
      "arrivals": {
        "Shinagawa": "14:30",
        "Shin-Yokohama": "14:42",
        "Nagoya": "16:04",
        "Kyoto": "16:39"
      },
      "days": "8ffe200121429c98a0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034181.html"
    },
    {
      "type": "Kodama",
      "number": 833,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "14:27",
        "Shinagawa": "14:34",
        "Shin-Yokohama": "14:45",
        "Odawara": "15:05",
        "Atami": "15:13",
        "Mishima": "15:25",
        "Shin-Fuji": "15:37",
        "Shizuoka": "15:52",
        "Kakegawa": "16:08",
        "Hamamatsu": "16:23",
        "Toyohashi": "16:39",
        "Mikawa-Anjo": "16:56",
        "Nagoya": "17:06"
      },
      "arrivals": {
        "Shinagawa": "14:33",
        "Shin-Yokohama": "14:44",
        "Odawara": "15:00",
        "Atami": "15:12",
        "Mishima": "15:20",
        "Shin-Fuji": "15:34",
        "Shizuoka": "15:47",
        "Kakegawa": "16:06",
        "Hamamatsu": "16:19",
        "Toyohashi": "16:35",
        "Mikawa-Anjo": "16:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128491.html"
    },
    {
      "type": "Nozomi",
      "number": 41,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:30",
        "Shinagawa": "14:37",
        "Shin-Yokohama": "14:48",
        "Nagoya": "16:10",
        "Kyoto": "16:46",
        "Shin-Osaka": "17:02",
        "Shin-Kobe": "17:15",
        "Okayama": "17:47",
        "Hiroshima": "18:24",
        "Tokuyama": "18:46",
        "Kokura": "19:14",
        "Hakata": "19:30"
      },
      "arrivals": {
        "Shinagawa": "14:36",
        "Shin-Yokohama": "14:47",
        "Nagoya": "16:09",
        "Kyoto": "16:44",
        "Shin-Osaka": "17:00",
        "Shin-Kobe": "17:14",
        "Okayama": "17:46",
        "Hiroshima": "18:23",
        "Tokuyama": "18:45",
        "Kokura": "19:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023401.html"
    },
    {
      "type": "Hikari",
      "number": 647,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:33",
        "Shinagawa": "14:40",
        "Shin-Yokohama": "14:51",
        "Toyohashi": "15:54",
        "Nagoya": "16:19",
        "Gifu-Hashima": "16:35",
        "Maibara": "16:53",
        "Kyoto": "17:13",
        "Shin-Osaka": "17:27"
      },
      "arrivals": {
        "Shinagawa": "14:39",
        "Shin-Yokohama": "14:50",
        "Toyohashi": "15:53",
        "Nagoya": "16:14",
        "Gifu-Hashima": "16:29",
        "Maibara": "16:47",
        "Kyoto": "17:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062251.html"
    },
    {
      "type": "Nozomi",
      "number": 179,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:39",
        "Shinagawa": "14:46",
        "Shin-Yokohama": "14:58",
        "Nagoya": "16:17",
        "Kyoto": "16:52",
        "Shin-Osaka": "17:08",
        "Shin-Kobe": "17:21",
        "Okayama": "17:54",
        "Fukuyama": "18:10",
        "Hiroshima": "18:34",
        "Kokura": "19:23",
        "Hakata": "19:39"
      },
      "arrivals": {
        "Shinagawa": "14:45",
        "Shin-Yokohama": "14:57",
        "Nagoya": "16:16",
        "Kyoto": "16:51",
        "Shin-Osaka": "17:06",
        "Shin-Kobe": "17:20",
        "Okayama": "17:53",
        "Fukuyama": "18:09",
        "Hiroshima": "18:33",
        "Kokura": "19:22"
      },
      "days": "024000000002010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047711.html"
    },
    {
      "type": "Nozomi",
      "number": 427,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:39",
        "Shinagawa": "14:46",
        "Shin-Yokohama": "14:58",
        "Nagoya": "16:17",
        "Kyoto": "16:52",
        "Shin-Osaka": "17:06"
      },
      "arrivals": {
        "Shinagawa": "14:45",
        "Shin-Yokohama": "14:57",
        "Nagoya": "16:16",
        "Kyoto": "16:51"
      },
      "days": "fdbffdffffeddefffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034171.html"
    },
    {
      "type": "Nozomi",
      "number": 181,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:42",
        "Shinagawa": "14:49",
        "Shin-Yokohama": "15:00",
        "Nagoya": "16:23",
        "Kyoto": "16:59",
        "Shin-Osaka": "17:14",
        "Shin-Kobe": "17:27",
        "Okayama": "17:59",
        "Hiroshima": "18:38",
        "Shin-Yamaguchi": "19:09",
        "Kokura": "19:29",
        "Hakata": "19:45"
      },
      "arrivals": {
        "Shinagawa": "14:48",
        "Shin-Yokohama": "14:59",
        "Nagoya": "16:22",
        "Kyoto": "16:57",
        "Shin-Osaka": "17:12",
        "Shin-Kobe": "17:26",
        "Okayama": "17:58",
        "Hiroshima": "18:37",
        "Shin-Yamaguchi": "19:08",
        "Kokura": "19:28"
      },
      "days": "058e04100000800a80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062901.html"
    },
    {
      "type": "Nozomi",
      "number": 429,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:42",
        "Shinagawa": "14:49",
        "Shin-Yokohama": "15:00",
        "Nagoya": "16:23",
        "Kyoto": "16:59",
        "Shin-Osaka": "17:12"
      },
      "arrivals": {
        "Shinagawa": "14:48",
        "Shin-Yokohama": "14:59",
        "Nagoya": "16:22",
        "Kyoto": "16:57"
      },
      "days": "0a6000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034161.html"
    },
    {
      "type": "Nozomi",
      "number": 75,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "14:48",
        "Shinagawa": "14:55",
        "Shin-Yokohama": "15:07",
        "Nagoya": "16:26",
        "Kyoto": "17:02",
        "Shin-Osaka": "17:17",
        "Shin-Kobe": "17:30",
        "Himeji": "17:46",
        "Okayama": "18:06",
        "Fukuyama": "18:23",
        "Hiroshima": "18:46"
      },
      "arrivals": {
        "Shinagawa": "14:54",
        "Shin-Yokohama": "15:06",
        "Nagoya": "16:25",
        "Kyoto": "17:00",
        "Shin-Osaka": "17:15",
        "Shin-Kobe": "17:29",
        "Himeji": "17:45",
        "Okayama": "18:05",
        "Fukuyama": "18:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089111.html"
    },
    {
      "type": "Nozomi",
      "number": 431,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:51",
        "Shinagawa": "14:59",
        "Shin-Yokohama": "15:10",
        "Nagoya": "16:32",
        "Kyoto": "17:07",
        "Shin-Osaka": "17:21"
      },
      "arrivals": {
        "Shinagawa": "14:58",
        "Shin-Yokohama": "15:09",
        "Nagoya": "16:31",
        "Kyoto": "17:06"
      },
      "days": "0ff700000000010084000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/035/038091.html"
    },
    {
      "type": "Kodama",
      "number": 835,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:57",
        "Shinagawa": "15:04",
        "Shin-Yokohama": "15:15",
        "Odawara": "15:35",
        "Atami": "15:43",
        "Mishima": "15:55",
        "Shin-Fuji": "16:08",
        "Shizuoka": "16:21",
        "Kakegawa": "16:36",
        "Hamamatsu": "16:51",
        "Toyohashi": "17:08",
        "Mikawa-Anjo": "17:25",
        "Nagoya": "17:43",
        "Gifu-Hashima": "17:58",
        "Maibara": "18:16",
        "Kyoto": "18:36",
        "Shin-Osaka": "18:51"
      },
      "arrivals": {
        "Shinagawa": "15:03",
        "Shin-Yokohama": "15:14",
        "Odawara": "15:30",
        "Atami": "15:42",
        "Mishima": "15:50",
        "Shin-Fuji": "16:03",
        "Shizuoka": "16:18",
        "Kakegawa": "16:34",
        "Hamamatsu": "16:46",
        "Toyohashi": "17:02",
        "Mikawa-Anjo": "17:21",
        "Nagoya": "17:37",
        "Gifu-Hashima": "17:53",
        "Maibara": "18:10",
        "Kyoto": "18:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128501.html"
    },
    {
      "type": "Nozomi",
      "number": 263,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:00",
        "Shinagawa": "15:07",
        "Shin-Yokohama": "15:18",
        "Nagoya": "16:41",
        "Kyoto": "17:16",
        "Shin-Osaka": "17:30"
      },
      "arrivals": {
        "Shinagawa": "15:06",
        "Shin-Yokohama": "15:17",
        "Nagoya": "16:39",
        "Kyoto": "17:15"
      },
      "days": "f911ffffffbfeeffebffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026221.html"
    },
    {
      "type": "Hikari",
      "number": 717,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "15:03",
        "Shinagawa": "15:10",
        "Shin-Yokohama": "15:21",
        "Mishima": "15:46",
        "Shizuoka": "16:07",
        "Hamamatsu": "16:31",
        "Nagoya": "17:03",
        "Kyoto": "17:43",
        "Shin-Osaka": "17:59",
        "Shin-Kobe": "18:12",
        "Nishi-Akashi": "18:23",
        "Himeji": "18:36",
        "Aioi": "18:47",
        "Okayama": "19:02"
      },
      "arrivals": {
        "Shinagawa": "15:09",
        "Shin-Yokohama": "15:20",
        "Mishima": "15:45",
        "Shizuoka": "16:02",
        "Hamamatsu": "16:27",
        "Nagoya": "17:01",
        "Kyoto": "17:37",
        "Shin-Osaka": "17:57",
        "Shin-Kobe": "18:11",
        "Nishi-Akashi": "18:19",
        "Himeji": "18:33",
        "Aioi": "18:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127951.html"
    },
    {
      "type": "Nozomi",
      "number": 435,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:09",
        "Shinagawa": "15:17",
        "Shin-Yokohama": "15:29",
        "Nagoya": "16:47",
        "Kyoto": "17:22",
        "Shin-Osaka": "17:36"
      },
      "arrivals": {
        "Shinagawa": "15:16",
        "Shin-Yokohama": "15:28",
        "Nagoya": "16:45",
        "Kyoto": "17:21"
      },
      "days": "0fee0451a1429d9e94000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062721.html"
    },
    {
      "type": "Nozomi",
      "number": 43,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:12",
        "Shinagawa": "15:19",
        "Shin-Yokohama": "15:31",
        "Nagoya": "16:49",
        "Kyoto": "17:25",
        "Shin-Osaka": "17:41",
        "Shin-Kobe": "17:54",
        "Okayama": "18:26",
        "Hiroshima": "19:03",
        "Shin-Yamaguchi": "19:34",
        "Kokura": "19:54",
        "Hakata": "20:09"
      },
      "arrivals": {
        "Shinagawa": "15:18",
        "Shin-Yokohama": "15:30",
        "Nagoya": "16:48",
        "Kyoto": "17:23",
        "Shin-Osaka": "17:39",
        "Shin-Kobe": "17:53",
        "Okayama": "18:25",
        "Hiroshima": "19:02",
        "Shin-Yamaguchi": "19:33",
        "Kokura": "19:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023381.html"
    },
    {
      "type": "Nozomi",
      "number": 437,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:18",
        "Shinagawa": "15:25",
        "Shin-Yokohama": "15:37",
        "Nagoya": "16:55",
        "Kyoto": "17:31",
        "Shin-Osaka": "17:45"
      },
      "arrivals": {
        "Shinagawa": "15:24",
        "Shin-Yokohama": "15:36",
        "Nagoya": "16:54",
        "Kyoto": "17:29"
      },
      "days": "0fe400000000800000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062711.html"
    },
    {
      "type": "Nozomi",
      "number": 185,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:21",
        "Shinagawa": "15:28",
        "Shin-Yokohama": "15:39",
        "Nagoya": "16:58",
        "Kyoto": "17:33",
        "Shin-Osaka": "17:50",
        "Shin-Kobe": "18:03",
        "Himeji": "18:19",
        "Okayama": "18:40",
        "Hiroshima": "19:16",
        "Kokura": "20:03",
        "Hakata": "20:18"
      },
      "arrivals": {
        "Shinagawa": "15:27",
        "Shin-Yokohama": "15:38",
        "Nagoya": "16:56",
        "Kyoto": "17:32",
        "Shin-Osaka": "17:48",
        "Shin-Kobe": "18:02",
        "Himeji": "18:18",
        "Okayama": "18:39",
        "Hiroshima": "19:15",
        "Kokura": "20:02"
      },
      "days": "090100002040810a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062911.html"
    },
    {
      "type": "Nozomi",
      "number": 185,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "15:21",
        "Shinagawa": "15:28",
        "Shin-Yokohama": "15:39",
        "Nagoya": "16:58",
        "Kyoto": "17:33",
        "Shin-Osaka": "17:50",
        "Shin-Kobe": "18:03",
        "Himeji": "18:19",
        "Okayama": "18:40",
        "Hiroshima": "19:15"
      },
      "arrivals": {
        "Shinagawa": "15:27",
        "Shin-Yokohama": "15:38",
        "Nagoya": "16:56",
        "Kyoto": "17:32",
        "Shin-Osaka": "17:48",
        "Shin-Kobe": "18:02",
        "Himeji": "18:18",
        "Okayama": "18:39"
      },
      "days": "06ee04000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114721.html"
    },
    {
      "type": "Nozomi",
      "number": 439,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:21",
        "Shinagawa": "15:28",
        "Shin-Yokohama": "15:39",
        "Nagoya": "16:58",
        "Kyoto": "17:33",
        "Shin-Osaka": "17:48"
      },
      "arrivals": {
        "Shinagawa": "15:27",
        "Shin-Yokohama": "15:38",
        "Nagoya": "16:56",
        "Kyoto": "17:32"
      },
      "days": "f010205f970e7ef570000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062701.html"
    },
    {
      "type": "Nozomi",
      "number": 441,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:24",
        "Shinagawa": "15:31",
        "Shin-Yokohama": "15:43",
        "Nagoya": "17:05",
        "Kyoto": "17:41",
        "Shin-Osaka": "17:54"
      },
      "arrivals": {
        "Shinagawa": "15:30",
        "Shin-Yokohama": "15:42",
        "Nagoya": "17:04",
        "Kyoto": "17:39"
      },
      "days": "07c400000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062691.html"
    },
    {
      "type": "Kodama",
      "number": 837,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "15:27",
        "Shinagawa": "15:34",
        "Shin-Yokohama": "15:45",
        "Odawara": "16:02",
        "Atami": "16:10",
        "Mishima": "16:22",
        "Shin-Fuji": "16:37",
        "Shizuoka": "16:52",
        "Kakegawa": "17:08",
        "Hamamatsu": "17:23",
        "Toyohashi": "17:39",
        "Mikawa-Anjo": "17:56",
        "Nagoya": "18:06"
      },
      "arrivals": {
        "Shinagawa": "15:33",
        "Shin-Yokohama": "15:44",
        "Odawara": "16:00",
        "Atami": "16:10",
        "Mishima": "16:17",
        "Shin-Fuji": "16:31",
        "Shizuoka": "16:47",
        "Kakegawa": "17:06",
        "Hamamatsu": "17:19",
        "Toyohashi": "17:35",
        "Mikawa-Anjo": "17:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128511.html"
    },
    {
      "type": "Nozomi",
      "number": 45,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:30",
        "Shinagawa": "15:37",
        "Shin-Yokohama": "15:48",
        "Nagoya": "17:10",
        "Kyoto": "17:46",
        "Shin-Osaka": "18:02",
        "Shin-Kobe": "18:15",
        "Okayama": "18:47",
        "Hiroshima": "19:24",
        "Tokuyama": "19:46",
        "Kokura": "20:14",
        "Hakata": "20:30"
      },
      "arrivals": {
        "Shinagawa": "15:36",
        "Shin-Yokohama": "15:47",
        "Nagoya": "17:09",
        "Kyoto": "17:44",
        "Shin-Osaka": "18:00",
        "Shin-Kobe": "18:14",
        "Okayama": "18:46",
        "Hiroshima": "19:23",
        "Tokuyama": "19:45",
        "Kokura": "20:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023371.html"
    },
    {
      "type": "Hikari",
      "number": 649,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:33",
        "Shinagawa": "15:40",
        "Shin-Yokohama": "15:51",
        "Odawara": "16:07",
        "Nagoya": "17:19",
        "Gifu-Hashima": "17:35",
        "Maibara": "17:53",
        "Kyoto": "18:13",
        "Shin-Osaka": "18:27"
      },
      "arrivals": {
        "Shinagawa": "15:39",
        "Shin-Yokohama": "15:50",
        "Odawara": "16:06",
        "Nagoya": "17:14",
        "Gifu-Hashima": "17:29",
        "Maibara": "17:47",
        "Kyoto": "18:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026581.html"
    },
    {
      "type": "Nozomi",
      "number": 187,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:39",
        "Shinagawa": "15:46",
        "Shin-Yokohama": "15:58",
        "Nagoya": "17:17",
        "Kyoto": "17:52",
        "Shin-Osaka": "18:08",
        "Shin-Kobe": "18:21",
        "Okayama": "18:54",
        "Fukuyama": "19:10",
        "Hiroshima": "19:34",
        "Kokura": "20:23",
        "Hakata": "20:39"
      },
      "arrivals": {
        "Shinagawa": "15:45",
        "Shin-Yokohama": "15:57",
        "Nagoya": "17:16",
        "Kyoto": "17:51",
        "Shin-Osaka": "18:06",
        "Shin-Kobe": "18:20",
        "Okayama": "18:53",
        "Fukuyama": "19:09",
        "Hiroshima": "19:33",
        "Kokura": "20:22"
      },
      "days": "000000008102000104000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176691.html"
    },
    {
      "type": "Nozomi",
      "number": 265,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:39",
        "Shinagawa": "15:46",
        "Shin-Yokohama": "15:58",
        "Nagoya": "17:17",
        "Kyoto": "17:52",
        "Shin-Osaka": "18:06"
      },
      "arrivals": {
        "Shinagawa": "15:45",
        "Shin-Yokohama": "15:57",
        "Nagoya": "17:16",
        "Kyoto": "17:51"
      },
      "days": "ffffffff7efdfffefbffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110741.html"
    },
    {
      "type": "Nozomi",
      "number": 189,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:42",
        "Shinagawa": "15:49",
        "Shin-Yokohama": "16:00",
        "Nagoya": "17:23",
        "Kyoto": "17:59",
        "Shin-Osaka": "18:14",
        "Shin-Kobe": "18:27",
        "Okayama": "18:59",
        "Hiroshima": "19:38",
        "Shin-Yamaguchi": "20:09",
        "Kokura": "20:29",
        "Hakata": "20:45"
      },
      "arrivals": {
        "Shinagawa": "15:48",
        "Shin-Yokohama": "15:59",
        "Nagoya": "17:22",
        "Kyoto": "17:57",
        "Shin-Osaka": "18:12",
        "Shin-Kobe": "18:26",
        "Okayama": "18:58",
        "Hiroshima": "19:37",
        "Shin-Yamaguchi": "20:08",
        "Kokura": "20:28"
      },
      "days": "0c0f04100000000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026701.html"
    },
    {
      "type": "Nozomi",
      "number": 77,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "15:48",
        "Shinagawa": "15:55",
        "Shin-Yokohama": "16:07",
        "Nagoya": "17:26",
        "Kyoto": "18:02",
        "Shin-Osaka": "18:17",
        "Shin-Kobe": "18:30",
        "Himeji": "18:46",
        "Okayama": "19:06",
        "Fukuyama": "19:23",
        "Hiroshima": "19:46"
      },
      "arrivals": {
        "Shinagawa": "15:54",
        "Shin-Yokohama": "16:06",
        "Nagoya": "17:25",
        "Kyoto": "18:00",
        "Shin-Osaka": "18:15",
        "Shin-Kobe": "18:29",
        "Himeji": "18:45",
        "Okayama": "19:05",
        "Fukuyama": "19:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089121.html"
    },
    {
      "type": "Nozomi",
      "number": 447,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:54",
        "Shinagawa": "16:01",
        "Shin-Yokohama": "16:13",
        "Nagoya": "17:35",
        "Kyoto": "18:11",
        "Shin-Osaka": "18:24"
      },
      "arrivals": {
        "Shinagawa": "16:00",
        "Shin-Yokohama": "16:12",
        "Nagoya": "17:33",
        "Kyoto": "18:09"
      },
      "days": "06c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062661.html"
    },
    {
      "type": "Kodama",
      "number": 839,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:57",
        "Shinagawa": "16:04",
        "Shin-Yokohama": "16:15",
        "Odawara": "16:35",
        "Atami": "16:43",
        "Mishima": "16:55",
        "Shin-Fuji": "17:08",
        "Shizuoka": "17:21",
        "Kakegawa": "17:38",
        "Hamamatsu": "17:51",
        "Toyohashi": "18:08",
        "Mikawa-Anjo": "18:25",
        "Nagoya": "18:43",
        "Gifu-Hashima": "18:58",
        "Maibara": "19:16",
        "Kyoto": "19:36",
        "Shin-Osaka": "19:51"
      },
      "arrivals": {
        "Shinagawa": "16:03",
        "Shin-Yokohama": "16:14",
        "Odawara": "16:30",
        "Atami": "16:42",
        "Mishima": "16:50",
        "Shin-Fuji": "17:03",
        "Shizuoka": "17:18",
        "Kakegawa": "17:34",
        "Hamamatsu": "17:49",
        "Toyohashi": "18:02",
        "Mikawa-Anjo": "18:21",
        "Nagoya": "18:37",
        "Gifu-Hashima": "18:53",
        "Maibara": "19:10",
        "Kyoto": "19:34"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128521.html"
    },
    {
      "type": "Nozomi",
      "number": 191,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:00",
        "Shinagawa": "16:07",
        "Shin-Yokohama": "16:18",
        "Nagoya": "17:41",
        "Kyoto": "18:16",
        "Shin-Osaka": "18:32",
        "Shin-Kobe": "18:45",
        "Okayama": "19:17",
        "Hiroshima": "19:56",
        "Tokuyama": "20:19",
        "Kokura": "20:47",
        "Hakata": "21:03"
      },
      "arrivals": {
        "Shinagawa": "16:06",
        "Shin-Yokohama": "16:17",
        "Nagoya": "17:39",
        "Kyoto": "18:15",
        "Shin-Osaka": "18:30",
        "Shin-Kobe": "18:44",
        "Okayama": "19:16",
        "Hiroshima": "19:55",
        "Tokuyama": "20:18",
        "Kokura": "20:46"
      },
      "days": "010120000000110204000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089461.html"
    },
    {
      "type": "Nozomi",
      "number": 267,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:00",
        "Shinagawa": "16:07",
        "Shin-Yokohama": "16:18",
        "Nagoya": "17:41",
        "Kyoto": "18:16",
        "Shin-Osaka": "18:30"
      },
      "arrivals": {
        "Shinagawa": "16:06",
        "Shin-Yokohama": "16:17",
        "Nagoya": "17:39",
        "Kyoto": "18:15"
      },
      "days": "fefedfffffffeefdfbffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110751.html"
    },
    {
      "type": "Hikari",
      "number": 719,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "16:03",
        "Shinagawa": "16:10",
        "Shin-Yokohama": "16:21",
        "Atami": "16:40",
        "Shizuoka": "17:07",
        "Hamamatsu": "17:31",
        "Nagoya": "18:03",
        "Kyoto": "18:43",
        "Shin-Osaka": "18:59",
        "Shin-Kobe": "19:12",
        "Nishi-Akashi": "19:23",
        "Himeji": "19:36",
        "Aioi": "19:47",
        "Okayama": "20:02"
      },
      "arrivals": {
        "Shinagawa": "16:09",
        "Shin-Yokohama": "16:20",
        "Atami": "16:39",
        "Shizuoka": "17:02",
        "Hamamatsu": "17:27",
        "Nagoya": "18:01",
        "Kyoto": "18:37",
        "Shin-Osaka": "18:57",
        "Shin-Kobe": "19:11",
        "Nishi-Akashi": "19:19",
        "Himeji": "19:33",
        "Aioi": "19:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127961.html"
    },
    {
      "type": "Nozomi",
      "number": 449,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:09",
        "Shinagawa": "16:17",
        "Shin-Yokohama": "16:29",
        "Nagoya": "17:47",
        "Kyoto": "18:22",
        "Shin-Osaka": "18:36"
      },
      "arrivals": {
        "Shinagawa": "16:16",
        "Shin-Yokohama": "16:28",
        "Nagoya": "17:45",
        "Kyoto": "18:21"
      },
      "days": "afcf2451a34695bab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062651.html"
    },
    {
      "type": "Nozomi",
      "number": 47,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:12",
        "Shinagawa": "16:19",
        "Shin-Yokohama": "16:31",
        "Nagoya": "17:49",
        "Kyoto": "18:25",
        "Shin-Osaka": "18:41",
        "Shin-Kobe": "18:54",
        "Okayama": "19:27",
        "Hiroshima": "20:03",
        "Shin-Yamaguchi": "20:34",
        "Kokura": "20:54",
        "Hakata": "21:09"
      },
      "arrivals": {
        "Shinagawa": "16:18",
        "Shin-Yokohama": "16:30",
        "Nagoya": "17:48",
        "Kyoto": "18:23",
        "Shin-Osaka": "18:39",
        "Shin-Kobe": "18:53",
        "Okayama": "19:26",
        "Hiroshima": "20:02",
        "Shin-Yamaguchi": "20:33",
        "Kokura": "20:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023361.html"
    },
    {
      "type": "Nozomi",
      "number": 451,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:18",
        "Shinagawa": "16:25",
        "Shin-Yokohama": "16:37",
        "Nagoya": "17:55",
        "Kyoto": "18:31",
        "Shin-Osaka": "18:45"
      },
      "arrivals": {
        "Shinagawa": "16:24",
        "Shin-Yokohama": "16:36",
        "Nagoya": "17:54",
        "Kyoto": "18:29"
      },
      "days": "0dc400000000011000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062641.html"
    },
    {
      "type": "Nozomi",
      "number": 193,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "16:21",
        "Shinagawa": "16:28",
        "Shin-Yokohama": "16:39",
        "Nagoya": "17:58",
        "Kyoto": "18:33",
        "Shin-Osaka": "18:50",
        "Shin-Kobe": "19:03",
        "Okayama": "19:37",
        "Hiroshima": "20:11"
      },
      "arrivals": {
        "Shinagawa": "16:27",
        "Shin-Yokohama": "16:38",
        "Nagoya": "17:56",
        "Kyoto": "18:32",
        "Shin-Osaka": "18:48",
        "Shin-Kobe": "19:02",
        "Okayama": "19:36"
      },
      "days": "02cf04000000800800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114731.html"
    },
    {
      "type": "Nozomi",
      "number": 193,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:21",
        "Shinagawa": "16:28",
        "Shin-Yokohama": "16:39",
        "Nagoya": "17:58",
        "Kyoto": "18:33",
        "Shin-Osaka": "18:50",
        "Shin-Kobe": "19:03",
        "Okayama": "19:37",
        "Hiroshima": "20:12",
        "Shin-Yamaguchi": "20:43",
        "Kokura": "21:03",
        "Hakata": "21:18"
      },
      "arrivals": {
        "Shinagawa": "16:27",
        "Shin-Yokohama": "16:38",
        "Nagoya": "17:56",
        "Kyoto": "18:32",
        "Shin-Osaka": "18:48",
        "Shin-Kobe": "19:02",
        "Okayama": "19:36",
        "Hiroshima": "20:11",
        "Shin-Yamaguchi": "20:43",
        "Kokura": "21:02"
      },
      "days": "000000402040010280000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089471.html"
    },
    {
      "type": "Nozomi",
      "number": 453,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:21",
        "Shinagawa": "16:28",
        "Shin-Yokohama": "16:39",
        "Nagoya": "17:58",
        "Kyoto": "18:33",
        "Shin-Osaka": "18:48"
      },
      "arrivals": {
        "Shinagawa": "16:27",
        "Shin-Yokohama": "16:38",
        "Nagoya": "17:56",
        "Kyoto": "18:32"
      },
      "days": "fd30e3979f2e7ef174000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062631.html"
    },
    {
      "type": "Nozomi",
      "number": 455,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:24",
        "Shinagawa": "16:31",
        "Shin-Yokohama": "16:43",
        "Nagoya": "18:05",
        "Kyoto": "18:41",
        "Shin-Osaka": "18:54"
      },
      "arrivals": {
        "Shinagawa": "16:30",
        "Shin-Yokohama": "16:42",
        "Nagoya": "18:04",
        "Kyoto": "18:39"
      },
      "days": "04c400000000010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062621.html"
    },
    {
      "type": "Kodama",
      "number": 841,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "16:27",
        "Shinagawa": "16:34",
        "Shin-Yokohama": "16:45",
        "Odawara": "17:05",
        "Atami": "17:13",
        "Mishima": "17:25",
        "Shin-Fuji": "17:37",
        "Shizuoka": "17:52",
        "Kakegawa": "18:08",
        "Hamamatsu": "18:23",
        "Toyohashi": "18:39",
        "Mikawa-Anjo": "18:56",
        "Nagoya": "19:06"
      },
      "arrivals": {
        "Shinagawa": "16:33",
        "Shin-Yokohama": "16:44",
        "Odawara": "17:00",
        "Atami": "17:12",
        "Mishima": "17:20",
        "Shin-Fuji": "17:34",
        "Shizuoka": "17:47",
        "Kakegawa": "18:06",
        "Hamamatsu": "18:19",
        "Toyohashi": "18:35",
        "Mikawa-Anjo": "18:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128531.html"
    },
    {
      "type": "Nozomi",
      "number": 49,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:30",
        "Shinagawa": "16:37",
        "Shin-Yokohama": "16:48",
        "Nagoya": "18:10",
        "Kyoto": "18:46",
        "Shin-Osaka": "19:02",
        "Shin-Kobe": "19:15",
        "Okayama": "19:47",
        "Fukuyama": "20:04",
        "Hiroshima": "20:28",
        "Kokura": "21:14",
        "Hakata": "21:30"
      },
      "arrivals": {
        "Shinagawa": "16:36",
        "Shin-Yokohama": "16:47",
        "Nagoya": "18:09",
        "Kyoto": "18:44",
        "Shin-Osaka": "19:00",
        "Shin-Kobe": "19:14",
        "Okayama": "19:46",
        "Fukuyama": "20:03",
        "Hiroshima": "20:27",
        "Kokura": "21:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023351.html"
    },
    {
      "type": "Hikari",
      "number": 651,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:33",
        "Shinagawa": "16:40",
        "Shin-Yokohama": "16:51",
        "Toyohashi": "17:54",
        "Nagoya": "18:19",
        "Gifu-Hashima": "18:35",
        "Maibara": "18:53",
        "Kyoto": "19:13",
        "Shin-Osaka": "19:27"
      },
      "arrivals": {
        "Shinagawa": "16:39",
        "Shin-Yokohama": "16:50",
        "Toyohashi": "17:53",
        "Nagoya": "18:14",
        "Gifu-Hashima": "18:29",
        "Maibara": "18:47",
        "Kyoto": "19:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062261.html"
    },
    {
      "type": "Nozomi",
      "number": 195,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:39",
        "Shinagawa": "16:46",
        "Shin-Yokohama": "16:58",
        "Nagoya": "18:17",
        "Kyoto": "18:52",
        "Shin-Osaka": "19:08",
        "Shin-Kobe": "19:21",
        "Okayama": "19:54",
        "Fukuyama": "20:10",
        "Hiroshima": "20:34",
        "Kokura": "21:23",
        "Hakata": "21:39"
      },
      "arrivals": {
        "Shinagawa": "16:45",
        "Shin-Yokohama": "16:57",
        "Nagoya": "18:16",
        "Kyoto": "18:51",
        "Shin-Osaka": "19:06",
        "Shin-Kobe": "19:20",
        "Okayama": "19:53",
        "Fukuyama": "20:09",
        "Hiroshima": "20:33",
        "Kokura": "21:22"
      },
      "days": "080104100000800814000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089481.html"
    },
    {
      "type": "Nozomi",
      "number": 269,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:39",
        "Shinagawa": "16:46",
        "Shin-Yokohama": "16:58",
        "Nagoya": "18:17",
        "Kyoto": "18:52",
        "Shin-Osaka": "19:06"
      },
      "arrivals": {
        "Shinagawa": "16:45",
        "Shin-Yokohama": "16:57",
        "Nagoya": "18:16",
        "Kyoto": "18:51"
      },
      "days": "f7fefbefffff7ff7ebffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110761.html"
    },
    {
      "type": "Nozomi",
      "number": 457,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:42",
        "Shinagawa": "16:49",
        "Shin-Yokohama": "17:00",
        "Nagoya": "18:23",
        "Kyoto": "18:59",
        "Shin-Osaka": "19:12"
      },
      "arrivals": {
        "Shinagawa": "16:48",
        "Shin-Yokohama": "16:59",
        "Nagoya": "18:22",
        "Kyoto": "18:57"
      },
      "days": "06ce1410a140890e04000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062611.html"
    },
    {
      "type": "Nozomi",
      "number": 51,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "16:48",
        "Shinagawa": "16:55",
        "Shin-Yokohama": "17:07",
        "Nagoya": "18:26",
        "Kyoto": "19:02",
        "Shin-Osaka": "19:17",
        "Shin-Kobe": "19:30",
        "Himeji": "19:46",
        "Okayama": "20:06",
        "Hiroshima": "20:43",
        "Kokura": "21:29",
        "Hakata": "21:45"
      },
      "arrivals": {
        "Shinagawa": "16:54",
        "Shin-Yokohama": "17:06",
        "Nagoya": "18:25",
        "Kyoto": "19:00",
        "Shin-Osaka": "19:15",
        "Shin-Kobe": "19:29",
        "Himeji": "19:45",
        "Okayama": "20:05",
        "Hiroshima": "20:42",
        "Kokura": "21:28"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/023341.html"
    },
    {
      "type": "Nozomi",
      "number": 459,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:51",
        "Shinagawa": "16:59",
        "Shin-Yokohama": "17:10",
        "Nagoya": "18:32",
        "Kyoto": "19:07",
        "Shin-Osaka": "19:21"
      },
      "arrivals": {
        "Shinagawa": "16:58",
        "Shin-Yokohama": "17:09",
        "Nagoya": "18:31",
        "Kyoto": "19:06"
      },
      "days": "0fc42453a142931ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062601.html"
    },
    {
      "type": "Kodama",
      "number": 843,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "16:57",
        "Shinagawa": "17:04",
        "Shin-Yokohama": "17:15",
        "Odawara": "17:35",
        "Atami": "17:43",
        "Mishima": "17:55",
        "Shin-Fuji": "18:08",
        "Shizuoka": "18:21",
        "Kakegawa": "18:36",
        "Hamamatsu": "18:51",
        "Toyohashi": "19:08",
        "Mikawa-Anjo": "19:25",
        "Nagoya": "19:37"
      },
      "arrivals": {
        "Shinagawa": "17:03",
        "Shin-Yokohama": "17:14",
        "Odawara": "17:30",
        "Atami": "17:42",
        "Mishima": "17:50",
        "Shin-Fuji": "18:03",
        "Shizuoka": "18:18",
        "Kakegawa": "18:34",
        "Hamamatsu": "18:46",
        "Toyohashi": "19:02",
        "Mikawa-Anjo": "19:21"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128541.html"
    },
    {
      "type": "Nozomi",
      "number": 199,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:00",
        "Shinagawa": "17:07",
        "Shin-Yokohama": "17:18",
        "Nagoya": "18:41",
        "Kyoto": "19:16",
        "Shin-Osaka": "19:32",
        "Shin-Kobe": "19:45",
        "Okayama": "20:17",
        "Hiroshima": "20:55",
        "Tokuyama": "21:19",
        "Kokura": "21:47",
        "Hakata": "22:03"
      },
      "arrivals": {
        "Shinagawa": "17:06",
        "Shin-Yokohama": "17:17",
        "Nagoya": "18:39",
        "Kyoto": "19:15",
        "Shin-Osaka": "19:30",
        "Shin-Kobe": "19:44",
        "Okayama": "20:16",
        "Hiroshima": "20:54",
        "Tokuyama": "21:18",
        "Kokura": "21:46"
      },
      "days": "0ecf04008100010800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114621.html"
    },
    {
      "type": "Nozomi",
      "number": 271,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:00",
        "Shinagawa": "17:07",
        "Shin-Yokohama": "17:18",
        "Nagoya": "18:41",
        "Kyoto": "19:16",
        "Shin-Osaka": "19:30"
      },
      "arrivals": {
        "Shinagawa": "17:06",
        "Shin-Yokohama": "17:17",
        "Nagoya": "18:39",
        "Kyoto": "19:15"
      },
      "days": "f130fbff7efffef7ffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110771.html"
    },
    {
      "type": "Hikari",
      "number": 721,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "17:03",
        "Shinagawa": "17:10",
        "Shin-Yokohama": "17:21",
        "Mishima": "17:46",
        "Shizuoka": "18:07",
        "Hamamatsu": "18:31",
        "Nagoya": "19:03",
        "Kyoto": "19:43",
        "Shin-Osaka": "19:59",
        "Shin-Kobe": "20:12",
        "Nishi-Akashi": "20:23",
        "Himeji": "20:36",
        "Aioi": "20:47",
        "Okayama": "21:02"
      },
      "arrivals": {
        "Shinagawa": "17:09",
        "Shin-Yokohama": "17:20",
        "Mishima": "17:45",
        "Shizuoka": "18:02",
        "Hamamatsu": "18:27",
        "Nagoya": "19:01",
        "Kyoto": "19:37",
        "Shin-Osaka": "19:57",
        "Shin-Kobe": "20:11",
        "Nishi-Akashi": "20:19",
        "Himeji": "20:33",
        "Aioi": "20:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127971.html"
    },
    {
      "type": "Nozomi",
      "number": 463,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:09",
        "Shinagawa": "17:17",
        "Shin-Yokohama": "17:29",
        "Nagoya": "18:47",
        "Kyoto": "19:22",
        "Shin-Osaka": "19:36"
      },
      "arrivals": {
        "Shinagawa": "17:16",
        "Shin-Yokohama": "17:28",
        "Nagoya": "18:45",
        "Kyoto": "19:21"
      },
      "days": "bfcf65d7af4eb5fab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062581.html"
    },
    {
      "type": "Nozomi",
      "number": 53,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:12",
        "Shinagawa": "17:19",
        "Shin-Yokohama": "17:31",
        "Nagoya": "18:49",
        "Kyoto": "19:25",
        "Shin-Osaka": "19:41",
        "Shin-Kobe": "19:54",
        "Okayama": "20:26",
        "Hiroshima": "21:03",
        "Shin-Yamaguchi": "21:34",
        "Kokura": "21:54",
        "Hakata": "22:09"
      },
      "arrivals": {
        "Shinagawa": "17:18",
        "Shin-Yokohama": "17:30",
        "Nagoya": "18:48",
        "Kyoto": "19:23",
        "Shin-Osaka": "19:39",
        "Shin-Kobe": "19:53",
        "Okayama": "20:25",
        "Hiroshima": "21:02",
        "Shin-Yamaguchi": "21:33",
        "Kokura": "21:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/025651.html"
    },
    {
      "type": "Nozomi",
      "number": 465,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:18",
        "Shinagawa": "17:25",
        "Shin-Yokohama": "17:37",
        "Nagoya": "18:55",
        "Kyoto": "19:31",
        "Shin-Osaka": "19:45"
      },
      "arrivals": {
        "Shinagawa": "17:24",
        "Shin-Yokohama": "17:36",
        "Nagoya": "18:54",
        "Kyoto": "19:29"
      },
      "days": "0bc42051a142913a14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062571.html"
    },
    {
      "type": "Nozomi",
      "number": 201,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "17:21",
        "Shinagawa": "17:28",
        "Shin-Yokohama": "17:39",
        "Nagoya": "18:58",
        "Kyoto": "19:33",
        "Shin-Osaka": "19:50",
        "Shin-Kobe": "20:03",
        "Okayama": "20:37",
        "Hiroshima": "21:11"
      },
      "arrivals": {
        "Shinagawa": "17:27",
        "Shin-Yokohama": "17:38",
        "Nagoya": "18:56",
        "Kyoto": "19:32",
        "Shin-Osaka": "19:48",
        "Shin-Kobe": "20:02",
        "Okayama": "20:36"
      },
      "days": "02ce20000002100200000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176641.html"
    },
    {
      "type": "Nozomi",
      "number": 201,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:21",
        "Shinagawa": "17:28",
        "Shin-Yokohama": "17:39",
        "Nagoya": "18:58",
        "Kyoto": "19:33",
        "Shin-Osaka": "19:50",
        "Shin-Kobe": "20:03",
        "Okayama": "20:37",
        "Hiroshima": "21:12",
        "Kokura": "21:59",
        "Hakata": "22:14"
      },
      "arrivals": {
        "Shinagawa": "17:27",
        "Shin-Yokohama": "17:38",
        "Nagoya": "18:56",
        "Kyoto": "19:32",
        "Shin-Osaka": "19:48",
        "Shin-Kobe": "20:02",
        "Okayama": "20:36",
        "Hiroshima": "21:11",
        "Kokura": "21:58"
      },
      "days": "090004002040810800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114631.html"
    },
    {
      "type": "Nozomi",
      "number": 273,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:21",
        "Shinagawa": "17:28",
        "Shin-Yokohama": "17:39",
        "Nagoya": "18:58",
        "Kyoto": "19:33",
        "Shin-Osaka": "19:48"
      },
      "arrivals": {
        "Shinagawa": "17:27",
        "Shin-Yokohama": "17:38",
        "Nagoya": "18:56",
        "Kyoto": "19:32"
      },
      "days": "f431cbdf9f3d6ef5f7efc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/110781.html"
    },
    {
      "type": "Nozomi",
      "number": 467,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:24",
        "Shinagawa": "17:31",
        "Shin-Yokohama": "17:43",
        "Nagoya": "19:05",
        "Kyoto": "19:41",
        "Shin-Osaka": "19:54"
      },
      "arrivals": {
        "Shinagawa": "17:30",
        "Shin-Yokohama": "17:42",
        "Nagoya": "19:04",
        "Kyoto": "19:39"
      },
      "days": "08c000408102110a90000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062561.html"
    },
    {
      "type": "Kodama",
      "number": 845,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "17:27",
        "Shinagawa": "17:34",
        "Shin-Yokohama": "17:45",
        "Odawara": "18:02",
        "Atami": "18:10",
        "Mishima": "18:22",
        "Shin-Fuji": "18:37",
        "Shizuoka": "18:52",
        "Kakegawa": "19:08",
        "Hamamatsu": "19:23",
        "Toyohashi": "19:39",
        "Mikawa-Anjo": "19:56",
        "Nagoya": "20:06"
      },
      "arrivals": {
        "Shinagawa": "17:33",
        "Shin-Yokohama": "17:44",
        "Odawara": "18:00",
        "Atami": "18:10",
        "Mishima": "18:17",
        "Shin-Fuji": "18:31",
        "Shizuoka": "18:47",
        "Kakegawa": "19:06",
        "Hamamatsu": "19:19",
        "Toyohashi": "19:35",
        "Mikawa-Anjo": "19:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128551.html"
    },
    {
      "type": "Nozomi",
      "number": 55,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:30",
        "Shinagawa": "17:37",
        "Shin-Yokohama": "17:48",
        "Nagoya": "19:10",
        "Kyoto": "19:46",
        "Shin-Osaka": "20:02",
        "Shin-Kobe": "20:15",
        "Okayama": "20:47",
        "Fukuyama": "21:04",
        "Hiroshima": "21:28",
        "Kokura": "22:14",
        "Hakata": "22:30"
      },
      "arrivals": {
        "Shinagawa": "17:36",
        "Shin-Yokohama": "17:47",
        "Nagoya": "19:09",
        "Kyoto": "19:44",
        "Shin-Osaka": "20:00",
        "Shin-Kobe": "20:14",
        "Okayama": "20:46",
        "Fukuyama": "21:03",
        "Hiroshima": "21:27",
        "Kokura": "22:13"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026251.html"
    },
    {
      "type": "Hikari",
      "number": 653,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:33",
        "Shinagawa": "17:40",
        "Shin-Yokohama": "17:51",
        "Odawara": "18:07",
        "Nagoya": "19:19",
        "Gifu-Hashima": "19:35",
        "Maibara": "19:53",
        "Kyoto": "20:13",
        "Shin-Osaka": "20:27"
      },
      "arrivals": {
        "Shinagawa": "17:39",
        "Shin-Yokohama": "17:50",
        "Odawara": "18:06",
        "Nagoya": "19:14",
        "Gifu-Hashima": "19:29",
        "Maibara": "19:47",
        "Kyoto": "20:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026571.html"
    },
    {
      "type": "Nozomi",
      "number": 203,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "17:39",
        "Shinagawa": "17:46",
        "Shin-Yokohama": "17:58",
        "Nagoya": "19:17",
        "Kyoto": "19:52",
        "Shin-Osaka": "20:08",
        "Shin-Kobe": "20:21",
        "Okayama": "20:54",
        "Fukuyama": "21:10",
        "Hiroshima": "21:33"
      },
      "arrivals": {
        "Shinagawa": "17:45",
        "Shin-Yokohama": "17:57",
        "Nagoya": "19:16",
        "Kyoto": "19:51",
        "Shin-Osaka": "20:06",
        "Shin-Kobe": "20:20",
        "Okayama": "20:53",
        "Fukuyama": "21:09"
      },
      "days": "000100108000000010000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176651.html"
    },
    {
      "type": "Nozomi",
      "number": 203,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:39",
        "Shinagawa": "17:46",
        "Shin-Yokohama": "17:58",
        "Nagoya": "19:17",
        "Kyoto": "19:52",
        "Shin-Osaka": "20:08",
        "Shin-Kobe": "20:21",
        "Okayama": "20:54",
        "Fukuyama": "21:10",
        "Hiroshima": "21:34",
        "Kokura": "22:23",
        "Hakata": "22:39"
      },
      "arrivals": {
        "Shinagawa": "17:45",
        "Shin-Yokohama": "17:57",
        "Nagoya": "19:16",
        "Kyoto": "19:51",
        "Shin-Osaka": "20:06",
        "Shin-Kobe": "20:20",
        "Okayama": "20:53",
        "Fukuyama": "21:09",
        "Hiroshima": "21:33",
        "Kokura": "22:22"
      },
      "days": "000004000000000204000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114641.html"
    },
    {
      "type": "Nozomi",
      "number": 275,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:39",
        "Shinagawa": "17:46",
        "Shin-Yokohama": "17:58",
        "Nagoya": "19:17",
        "Kyoto": "19:52",
        "Shin-Osaka": "20:06"
      },
      "arrivals": {
        "Shinagawa": "17:45",
        "Shin-Yokohama": "17:57",
        "Nagoya": "19:16",
        "Kyoto": "19:51"
      },
      "days": "fffefbef7ffffffdebffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127981.html"
    },
    {
      "type": "Nozomi",
      "number": 205,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "17:42",
        "Shinagawa": "17:49",
        "Shin-Yokohama": "18:00",
        "Nagoya": "19:23",
        "Kyoto": "19:59",
        "Shin-Osaka": "20:14",
        "Shin-Kobe": "20:27",
        "Okayama": "20:59",
        "Hiroshima": "21:38",
        "Shin-Yamaguchi": "22:09",
        "Kokura": "22:29",
        "Hakata": "22:45"
      },
      "arrivals": {
        "Shinagawa": "17:48",
        "Shin-Yokohama": "17:59",
        "Nagoya": "19:22",
        "Kyoto": "19:57",
        "Shin-Osaka": "20:12",
        "Shin-Kobe": "20:26",
        "Okayama": "20:58",
        "Hiroshima": "21:37",
        "Shin-Yamaguchi": "22:08",
        "Kokura": "22:28"
      },
      "days": "080004000000800000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176701.html"
    },
    {
      "type": "Nozomi",
      "number": 469,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:42",
        "Shinagawa": "17:49",
        "Shin-Yokohama": "18:00",
        "Nagoya": "19:23",
        "Kyoto": "19:59",
        "Shin-Osaka": "20:12"
      },
      "arrivals": {
        "Shinagawa": "17:48",
        "Shin-Yokohama": "17:59",
        "Nagoya": "19:22",
        "Kyoto": "19:57"
      },
      "days": "00c400000002110800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062552.html"
    },
    {
      "type": "Nozomi",
      "number": 79,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "17:48",
        "Shinagawa": "17:55",
        "Shin-Yokohama": "18:07",
        "Nagoya": "19:26",
        "Kyoto": "20:02",
        "Shin-Osaka": "20:17",
        "Shin-Kobe": "20:30",
        "Himeji": "20:46",
        "Okayama": "21:06",
        "Fukuyama": "21:23",
        "Hiroshima": "21:46"
      },
      "arrivals": {
        "Shinagawa": "17:54",
        "Shin-Yokohama": "18:06",
        "Nagoya": "19:25",
        "Kyoto": "20:00",
        "Shin-Osaka": "20:15",
        "Shin-Kobe": "20:29",
        "Himeji": "20:45",
        "Okayama": "21:05",
        "Fukuyama": "21:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089131.html"
    },
    {
      "type": "Nozomi",
      "number": 471,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:51",
        "Shinagawa": "17:59",
        "Shin-Yokohama": "18:10",
        "Nagoya": "19:32",
        "Kyoto": "20:07",
        "Shin-Osaka": "20:21"
      },
      "arrivals": {
        "Shinagawa": "17:58",
        "Shin-Yokohama": "18:09",
        "Nagoya": "19:31",
        "Kyoto": "20:06"
      },
      "days": "00c000000000000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062541.html"
    },
    {
      "type": "Nozomi",
      "number": 473,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "17:54",
        "Shinagawa": "18:01",
        "Shin-Yokohama": "18:13",
        "Nagoya": "19:35",
        "Kyoto": "20:11",
        "Shin-Osaka": "20:24"
      },
      "arrivals": {
        "Shinagawa": "18:00",
        "Shin-Yokohama": "18:12",
        "Nagoya": "19:33",
        "Kyoto": "20:09"
      },
      "days": "0fcc24d3a346913ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062531.html"
    },
    {
      "type": "Kodama",
      "number": 847,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "17:57",
        "Shinagawa": "18:04",
        "Shin-Yokohama": "18:15",
        "Odawara": "18:35",
        "Atami": "18:43",
        "Mishima": "18:55",
        "Shin-Fuji": "19:08",
        "Shizuoka": "19:21",
        "Kakegawa": "19:36",
        "Hamamatsu": "19:51",
        "Toyohashi": "20:08",
        "Mikawa-Anjo": "20:25",
        "Nagoya": "20:37"
      },
      "arrivals": {
        "Shinagawa": "18:03",
        "Shin-Yokohama": "18:14",
        "Odawara": "18:30",
        "Atami": "18:42",
        "Mishima": "18:50",
        "Shin-Fuji": "19:03",
        "Shizuoka": "19:18",
        "Kakegawa": "19:34",
        "Hamamatsu": "19:46",
        "Toyohashi": "20:02",
        "Mikawa-Anjo": "20:21"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128571.html"
    },
    {
      "type": "Nozomi",
      "number": 207,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "18:00",
        "Shinagawa": "18:07",
        "Shin-Yokohama": "18:18",
        "Nagoya": "19:41",
        "Kyoto": "20:16",
        "Shin-Osaka": "20:32",
        "Shin-Kobe": "20:45",
        "Okayama": "21:17",
        "Hiroshima": "21:56",
        "Tokuyama": "22:19",
        "Kokura": "22:47",
        "Hakata": "23:03"
      },
      "arrivals": {
        "Shinagawa": "18:06",
        "Shin-Yokohama": "18:17",
        "Nagoya": "19:39",
        "Kyoto": "20:15",
        "Shin-Osaka": "20:30",
        "Shin-Kobe": "20:44",
        "Okayama": "21:16",
        "Hiroshima": "21:55",
        "Tokuyama": "22:18",
        "Kokura": "22:46"
      },
      "days": "080124400102110810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176711.html"
    },
    {
      "type": "Nozomi",
      "number": 277,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:00",
        "Shinagawa": "18:07",
        "Shin-Yokohama": "18:18",
        "Nagoya": "19:41",
        "Kyoto": "20:16",
        "Shin-Osaka": "20:30"
      },
      "arrivals": {
        "Shinagawa": "18:06",
        "Shin-Yokohama": "18:17",
        "Nagoya": "19:39",
        "Kyoto": "20:15"
      },
      "days": "f7fedbbffefdeef7efffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/127991.html"
    },
    {
      "type": "Hikari",
      "number": 655,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:03",
        "Shinagawa": "18:10",
        "Shin-Yokohama": "18:21",
        "Atami": "18:40",
        "Shizuoka": "19:07",
        "Hamamatsu": "19:31",
        "Nagoya": "20:02",
        "Gifu-Hashima": "20:19",
        "Maibara": "20:35",
        "Kyoto": "20:56",
        "Shin-Osaka": "21:09"
      },
      "arrivals": {
        "Shinagawa": "18:09",
        "Shin-Yokohama": "18:20",
        "Atami": "18:39",
        "Shizuoka": "19:02",
        "Hamamatsu": "19:27",
        "Nagoya": "20:01",
        "Gifu-Hashima": "20:12",
        "Maibara": "20:32",
        "Kyoto": "20:54"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062271.html"
    },
    {
      "type": "Nozomi",
      "number": 475,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:09",
        "Shinagawa": "18:17",
        "Shin-Yokohama": "18:29",
        "Nagoya": "19:47",
        "Kyoto": "20:22",
        "Shin-Osaka": "20:36"
      },
      "arrivals": {
        "Shinagawa": "18:16",
        "Shin-Yokohama": "18:28",
        "Nagoya": "19:45",
        "Kyoto": "20:21"
      },
      "days": "ffceedd7af4ef5fbf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089491.html"
    },
    {
      "type": "Nozomi",
      "number": 57,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "18:12",
        "Shinagawa": "18:19",
        "Shin-Yokohama": "18:31",
        "Nagoya": "19:49",
        "Kyoto": "20:25",
        "Shin-Osaka": "20:41",
        "Shin-Kobe": "20:54",
        "Okayama": "21:26",
        "Hiroshima": "22:03",
        "Shin-Yamaguchi": "22:34",
        "Kokura": "22:54",
        "Hakata": "23:09"
      },
      "arrivals": {
        "Shinagawa": "18:18",
        "Shin-Yokohama": "18:30",
        "Nagoya": "19:48",
        "Kyoto": "20:23",
        "Shin-Osaka": "20:39",
        "Shin-Kobe": "20:53",
        "Okayama": "21:25",
        "Hiroshima": "22:02",
        "Shin-Yamaguchi": "22:33",
        "Kokura": "22:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029481.html"
    },
    {
      "type": "Nozomi",
      "number": 477,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:18",
        "Shinagawa": "18:25",
        "Shin-Yokohama": "18:37",
        "Nagoya": "19:55",
        "Kyoto": "20:31",
        "Shin-Osaka": "20:45"
      },
      "arrivals": {
        "Shinagawa": "18:24",
        "Shin-Yokohama": "18:36",
        "Nagoya": "19:54",
        "Kyoto": "20:29"
      },
      "days": "09c02041a306313834000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089501.html"
    },
    {
      "type": "Nozomi",
      "number": 209,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "18:21",
        "Shinagawa": "18:28",
        "Shin-Yokohama": "18:39",
        "Nagoya": "19:58",
        "Kyoto": "20:33",
        "Shin-Osaka": "20:50",
        "Shin-Kobe": "21:03",
        "Okayama": "21:35",
        "Fukuyama": "21:52",
        "Hiroshima": "22:16",
        "Kokura": "23:02",
        "Hakata": "23:18"
      },
      "arrivals": {
        "Shinagawa": "18:27",
        "Shin-Yokohama": "18:38",
        "Nagoya": "19:56",
        "Kyoto": "20:32",
        "Shin-Osaka": "20:48",
        "Shin-Kobe": "21:02",
        "Okayama": "21:34",
        "Fukuyama": "21:51",
        "Hiroshima": "22:15",
        "Kokura": "23:01"
      },
      "days": "088004102000900a04000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176721.html"
    },
    {
      "type": "Nozomi",
      "number": 279,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:21",
        "Shinagawa": "18:28",
        "Shin-Yokohama": "18:39",
        "Nagoya": "19:58",
        "Kyoto": "20:33",
        "Shin-Osaka": "20:48"
      },
      "arrivals": {
        "Shinagawa": "18:27",
        "Shin-Yokohama": "18:38",
        "Nagoya": "19:56",
        "Kyoto": "20:32"
      },
      "days": "f77febcf9f7f6ff5fbefc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128001.html"
    },
    {
      "type": "Nozomi",
      "number": 479,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:24",
        "Shinagawa": "18:31",
        "Shin-Yokohama": "18:43",
        "Nagoya": "20:05",
        "Kyoto": "20:41",
        "Shin-Osaka": "20:54"
      },
      "arrivals": {
        "Shinagawa": "18:30",
        "Shin-Yokohama": "18:42",
        "Nagoya": "20:04",
        "Kyoto": "20:39"
      },
      "days": "09c420508142111830000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089511.html"
    },
    {
      "type": "Kodama",
      "number": 849,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "18:27",
        "Shinagawa": "18:34",
        "Shin-Yokohama": "18:45",
        "Odawara": "19:05",
        "Atami": "19:13",
        "Mishima": "19:25",
        "Shin-Fuji": "19:37",
        "Shizuoka": "19:52",
        "Kakegawa": "20:08",
        "Hamamatsu": "20:23",
        "Toyohashi": "20:39",
        "Mikawa-Anjo": "20:55",
        "Nagoya": "21:06"
      },
      "arrivals": {
        "Shinagawa": "18:33",
        "Shin-Yokohama": "18:44",
        "Odawara": "19:00",
        "Atami": "19:12",
        "Mishima": "19:20",
        "Shin-Fuji": "19:34",
        "Shizuoka": "19:47",
        "Kakegawa": "20:06",
        "Hamamatsu": "20:19",
        "Toyohashi": "20:34",
        "Mikawa-Anjo": "20:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128581.html"
    },
    {
      "type": "Nozomi",
      "number": 81,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "18:30",
        "Shinagawa": "18:37",
        "Shin-Yokohama": "18:48",
        "Nagoya": "20:10",
        "Kyoto": "20:46",
        "Shin-Osaka": "21:02",
        "Shin-Kobe": "21:15",
        "Himeji": "21:31",
        "Okayama": "21:51",
        "Fukuyama": "22:07",
        "Hiroshima": "22:30"
      },
      "arrivals": {
        "Shinagawa": "18:36",
        "Shin-Yokohama": "18:47",
        "Nagoya": "20:09",
        "Kyoto": "20:44",
        "Shin-Osaka": "21:00",
        "Shin-Kobe": "21:14",
        "Himeji": "21:30",
        "Okayama": "21:50",
        "Fukuyama": "22:07"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062181.html"
    },
    {
      "type": "Hikari",
      "number": 657,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:33",
        "Shinagawa": "18:40",
        "Shin-Yokohama": "18:51",
        "Shizuoka": "19:30",
        "Toyohashi": "19:59",
        "Nagoya": "20:20",
        "Gifu-Hashima": "20:35",
        "Maibara": "20:53",
        "Kyoto": "21:13",
        "Shin-Osaka": "21:27"
      },
      "arrivals": {
        "Shinagawa": "18:39",
        "Shin-Yokohama": "18:50",
        "Shizuoka": "19:29",
        "Toyohashi": "19:57",
        "Nagoya": "20:19",
        "Gifu-Hashima": "20:29",
        "Maibara": "20:47",
        "Kyoto": "21:12"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026561.html"
    },
    {
      "type": "Kodama",
      "number": 903,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Mishima",
      "times": {
        "Tokyo": "18:36",
        "Shinagawa": "18:43",
        "Shin-Yokohama": "18:55",
        "Odawara": "19:14",
        "Atami": "19:22",
        "Mishima": "19:29"
      },
      "arrivals": {
        "Shinagawa": "18:42",
        "Shin-Yokohama": "18:54",
        "Odawara": "19:09",
        "Atami": "19:21"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128591.html"
    },
    {
      "type": "Nozomi",
      "number": 281,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:39",
        "Shinagawa": "18:46",
        "Shin-Yokohama": "18:58",
        "Nagoya": "20:17",
        "Kyoto": "20:52",
        "Shin-Osaka": "21:06"
      },
      "arrivals": {
        "Shinagawa": "18:45",
        "Shin-Yokohama": "18:57",
        "Nagoya": "20:16",
        "Kyoto": "20:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128011.html"
    },
    {
      "type": "Nozomi",
      "number": 211,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "18:42",
        "Shinagawa": "18:49",
        "Shin-Yokohama": "19:00",
        "Nagoya": "20:23",
        "Kyoto": "20:59",
        "Shin-Osaka": "21:14",
        "Shin-Kobe": "21:27",
        "Okayama": "21:59",
        "Hiroshima": "22:34",
        "Shin-Yamaguchi": "23:06",
        "Kokura": "23:26",
        "Hakata": "23:42"
      },
      "arrivals": {
        "Shinagawa": "18:48",
        "Shin-Yokohama": "18:59",
        "Nagoya": "20:22",
        "Kyoto": "20:57",
        "Shin-Osaka": "21:12",
        "Shin-Kobe": "21:26",
        "Okayama": "21:58",
        "Hiroshima": "22:33",
        "Shin-Yamaguchi": "23:06",
        "Kokura": "23:25"
      },
      "days": "080000000100800a00000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176731.html"
    },
    {
      "type": "Nozomi",
      "number": 481,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:42",
        "Shinagawa": "18:49",
        "Shin-Yokohama": "19:00",
        "Nagoya": "20:23",
        "Kyoto": "20:59",
        "Shin-Osaka": "21:12"
      },
      "arrivals": {
        "Shinagawa": "18:48",
        "Shin-Yokohama": "18:59",
        "Nagoya": "20:22",
        "Kyoto": "20:57"
      },
      "days": "00c020408002111010000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089521.html"
    },
    {
      "type": "Nozomi",
      "number": 483,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:48",
        "Shinagawa": "18:55",
        "Shin-Yokohama": "19:07",
        "Nagoya": "20:26",
        "Kyoto": "21:02",
        "Shin-Osaka": "21:15"
      },
      "arrivals": {
        "Shinagawa": "18:54",
        "Shin-Yokohama": "19:06",
        "Nagoya": "20:25",
        "Kyoto": "21:00"
      },
      "days": "3fc4205ba746306810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089531.html"
    },
    {
      "type": "Nozomi",
      "number": 59,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "18:51",
        "Shinagawa": "18:59",
        "Shin-Yokohama": "19:10",
        "Nagoya": "20:33",
        "Kyoto": "21:07",
        "Shin-Osaka": "21:23",
        "Shin-Kobe": "21:36",
        "Okayama": "22:09",
        "Hiroshima": "22:45",
        "Tokuyama": "23:08",
        "Kokura": "23:36",
        "Hakata": "23:51"
      },
      "arrivals": {
        "Shinagawa": "18:58",
        "Shin-Yokohama": "19:09",
        "Nagoya": "20:31",
        "Kyoto": "21:06",
        "Shin-Osaka": "21:21",
        "Shin-Kobe": "21:35",
        "Okayama": "22:08",
        "Hiroshima": "22:44",
        "Tokuyama": "23:07",
        "Kokura": "23:35"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029471.html"
    },
    {
      "type": "Nozomi",
      "number": 485,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "18:54",
        "Shinagawa": "19:01",
        "Shin-Yokohama": "19:13",
        "Nagoya": "20:35",
        "Kyoto": "21:11",
        "Shin-Osaka": "21:24"
      },
      "arrivals": {
        "Shinagawa": "19:00",
        "Shin-Yokohama": "19:12",
        "Nagoya": "20:33",
        "Kyoto": "21:09"
      },
      "days": "084024c08102951ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102801.html"
    },
    {
      "type": "Kodama",
      "number": 851,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "18:57",
        "Shinagawa": "19:04",
        "Shin-Yokohama": "19:15",
        "Odawara": "19:35",
        "Atami": "19:43",
        "Mishima": "19:55",
        "Shin-Fuji": "20:08",
        "Shizuoka": "20:21",
        "Kakegawa": "20:39",
        "Hamamatsu": "20:54",
        "Toyohashi": "21:08",
        "Mikawa-Anjo": "21:25",
        "Nagoya": "21:36"
      },
      "arrivals": {
        "Shinagawa": "19:03",
        "Shin-Yokohama": "19:14",
        "Odawara": "19:30",
        "Atami": "19:42",
        "Mishima": "19:50",
        "Shin-Fuji": "20:03",
        "Shizuoka": "20:18",
        "Kakegawa": "20:34",
        "Hamamatsu": "20:50",
        "Toyohashi": "21:06",
        "Mikawa-Anjo": "21:20"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128601.html"
    },
    {
      "type": "Nozomi",
      "number": 213,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "19:00",
        "Shinagawa": "19:07",
        "Shin-Yokohama": "19:18",
        "Nagoya": "20:41",
        "Kyoto": "21:16",
        "Shin-Osaka": "21:31",
        "Shin-Kobe": "21:45",
        "Okayama": "22:17",
        "Fukuyama": "22:33",
        "Hiroshima": "22:57",
        "Kokura": "23:44",
        "Hakata": "23:59"
      },
      "arrivals": {
        "Shinagawa": "19:06",
        "Shin-Yokohama": "19:17",
        "Nagoya": "20:39",
        "Kyoto": "21:15",
        "Shin-Osaka": "21:29",
        "Shin-Kobe": "21:44",
        "Okayama": "22:16",
        "Fukuyama": "22:33",
        "Hiroshima": "22:56",
        "Kokura": "23:43"
      },
      "days": "080000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176741.html"
    },
    {
      "type": "Nozomi",
      "number": 283,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:00",
        "Shinagawa": "19:07",
        "Shin-Yokohama": "19:18",
        "Nagoya": "20:41",
        "Kyoto": "21:16",
        "Shin-Osaka": "21:29"
      },
      "arrivals": {
        "Shinagawa": "19:06",
        "Shin-Yokohama": "19:17",
        "Nagoya": "20:39",
        "Kyoto": "21:15"
      },
      "days": "f7ffffffffffffffffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128021.html"
    },
    {
      "type": "Hikari",
      "number": 659,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:03",
        "Shinagawa": "19:10",
        "Shin-Yokohama": "19:21",
        "Mishima": "19:46",
        "Shizuoka": "20:07",
        "Hamamatsu": "20:31",
        "Nagoya": "21:02",
        "Gifu-Hashima": "21:14",
        "Maibara": "21:30",
        "Kyoto": "21:50",
        "Shin-Osaka": "22:03"
      },
      "arrivals": {
        "Shinagawa": "19:09",
        "Shin-Yokohama": "19:20",
        "Mishima": "19:45",
        "Shizuoka": "20:02",
        "Hamamatsu": "20:27",
        "Nagoya": "21:01",
        "Gifu-Hashima": "21:12",
        "Maibara": "21:27",
        "Kyoto": "21:49"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062281.html"
    },
    {
      "type": "Nozomi",
      "number": 83,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "19:09",
        "Shinagawa": "19:17",
        "Shin-Yokohama": "19:29",
        "Nagoya": "20:47",
        "Kyoto": "21:22",
        "Shin-Osaka": "21:38",
        "Shin-Kobe": "21:51",
        "Himeji": "22:07",
        "Okayama": "22:27",
        "Fukuyama": "22:44",
        "Hiroshima": "23:07"
      },
      "arrivals": {
        "Shinagawa": "19:16",
        "Shin-Yokohama": "19:28",
        "Nagoya": "20:45",
        "Kyoto": "21:21",
        "Shin-Osaka": "21:36",
        "Shin-Kobe": "21:50",
        "Himeji": "22:06",
        "Okayama": "22:26",
        "Fukuyama": "22:43"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062201.html"
    },
    {
      "type": "Nozomi",
      "number": 487,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:12",
        "Shinagawa": "19:19",
        "Shin-Yokohama": "19:31",
        "Nagoya": "20:49",
        "Kyoto": "21:25",
        "Shin-Osaka": "21:39"
      },
      "arrivals": {
        "Shinagawa": "19:18",
        "Shin-Yokohama": "19:30",
        "Nagoya": "20:48",
        "Kyoto": "21:23"
      },
      "days": "09802050a102910810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102811.html"
    },
    {
      "type": "Nozomi",
      "number": 489,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:18",
        "Shinagawa": "19:25",
        "Shin-Yokohama": "19:37",
        "Nagoya": "20:55",
        "Kyoto": "21:31",
        "Shin-Osaka": "21:45"
      },
      "arrivals": {
        "Shinagawa": "19:24",
        "Shin-Yokohama": "19:36",
        "Nagoya": "20:54",
        "Kyoto": "21:29"
      },
      "days": "09442450a146913a34000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114691.html"
    },
    {
      "type": "Nozomi",
      "number": 85,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "19:21",
        "Shinagawa": "19:28",
        "Shin-Yokohama": "19:39",
        "Nagoya": "20:58",
        "Kyoto": "21:33",
        "Shin-Osaka": "21:50",
        "Shin-Kobe": "22:03",
        "Himeji": "22:19",
        "Okayama": "22:38"
      },
      "arrivals": {
        "Shinagawa": "19:27",
        "Shin-Yokohama": "19:38",
        "Nagoya": "20:56",
        "Kyoto": "21:32",
        "Shin-Osaka": "21:48",
        "Shin-Kobe": "22:02",
        "Himeji": "22:18"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089141.html"
    },
    {
      "type": "Nozomi",
      "number": 491,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:24",
        "Shinagawa": "19:31",
        "Shin-Yokohama": "19:43",
        "Nagoya": "21:05",
        "Kyoto": "21:41",
        "Shin-Osaka": "21:54"
      },
      "arrivals": {
        "Shinagawa": "19:30",
        "Shin-Yokohama": "19:42",
        "Nagoya": "21:03",
        "Kyoto": "21:39"
      },
      "days": "090020008102110810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114701.html"
    },
    {
      "type": "Kodama",
      "number": 853,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "19:27",
        "Shinagawa": "19:34",
        "Shin-Yokohama": "19:45",
        "Odawara": "20:05",
        "Atami": "20:13",
        "Mishima": "20:25",
        "Shin-Fuji": "20:37",
        "Shizuoka": "20:52",
        "Kakegawa": "21:10",
        "Hamamatsu": "21:23",
        "Toyohashi": "21:39",
        "Mikawa-Anjo": "21:53",
        "Nagoya": "22:04"
      },
      "arrivals": {
        "Shinagawa": "19:33",
        "Shin-Yokohama": "19:44",
        "Odawara": "20:00",
        "Atami": "20:12",
        "Mishima": "20:20",
        "Shin-Fuji": "20:34",
        "Shizuoka": "20:47",
        "Kakegawa": "21:05",
        "Hamamatsu": "21:19",
        "Toyohashi": "21:34",
        "Mikawa-Anjo": "21:51"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128611.html"
    },
    {
      "type": "Hikari",
      "number": 661,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:30",
        "Shinagawa": "19:37",
        "Shin-Yokohama": "19:48",
        "Shizuoka": "20:27",
        "Hamamatsu": "20:47",
        "Nagoya": "21:15",
        "Gifu-Hashima": "21:27",
        "Maibara": "21:45",
        "Kyoto": "22:05",
        "Shin-Osaka": "22:18"
      },
      "arrivals": {
        "Shinagawa": "19:36",
        "Shin-Yokohama": "19:47",
        "Shizuoka": "20:24",
        "Hamamatsu": "20:46",
        "Nagoya": "21:14",
        "Gifu-Hashima": "21:25",
        "Maibara": "21:40",
        "Kyoto": "22:04"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026551.html"
    },
    {
      "type": "Nozomi",
      "number": 493,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:33",
        "Shinagawa": "19:40",
        "Shin-Yokohama": "19:51",
        "Nagoya": "21:10",
        "Kyoto": "21:47",
        "Shin-Osaka": "22:00"
      },
      "arrivals": {
        "Shinagawa": "19:39",
        "Shin-Yokohama": "19:50",
        "Nagoya": "21:09",
        "Kyoto": "21:45"
      },
      "days": "ff8f6dd7af4ef7faf4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176751.html"
    },
    {
      "type": "Kodama",
      "number": 905,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Mishima",
      "times": {
        "Tokyo": "19:36",
        "Shinagawa": "19:43",
        "Shin-Yokohama": "19:55",
        "Odawara": "20:14",
        "Atami": "20:22",
        "Mishima": "20:29"
      },
      "arrivals": {
        "Shinagawa": "19:42",
        "Shin-Yokohama": "19:54",
        "Odawara": "20:09",
        "Atami": "20:21"
      },
      "days": "fd83f3efdfbf76fd7bf7c",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128621.html"
    },
    {
      "type": "Nozomi",
      "number": 87,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "19:39",
        "Shinagawa": "19:46",
        "Shin-Yokohama": "19:58",
        "Nagoya": "21:18",
        "Kyoto": "21:53",
        "Shin-Osaka": "22:08",
        "Shin-Kobe": "22:21",
        "Himeji": "22:37",
        "Okayama": "22:57",
        "Hiroshima": "23:32"
      },
      "arrivals": {
        "Shinagawa": "19:45",
        "Shin-Yokohama": "19:57",
        "Nagoya": "21:17",
        "Kyoto": "21:52",
        "Shin-Osaka": "22:06",
        "Shin-Kobe": "22:20",
        "Himeji": "22:36",
        "Okayama": "22:56"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062221.html"
    },
    {
      "type": "Nozomi",
      "number": 495,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:42",
        "Shinagawa": "19:49",
        "Shin-Yokohama": "20:00",
        "Nagoya": "21:23",
        "Kyoto": "21:59",
        "Shin-Osaka": "22:12"
      },
      "arrivals": {
        "Shinagawa": "19:48",
        "Shin-Yokohama": "19:59",
        "Nagoya": "21:22",
        "Kyoto": "21:58"
      },
      "days": "08042010a002100800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176761.html"
    },
    {
      "type": "Nozomi",
      "number": 285,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:48",
        "Shinagawa": "19:55",
        "Shin-Yokohama": "20:07",
        "Nagoya": "21:26",
        "Kyoto": "22:02",
        "Shin-Osaka": "22:15"
      },
      "arrivals": {
        "Shinagawa": "19:54",
        "Shin-Yokohama": "20:06",
        "Nagoya": "21:25",
        "Kyoto": "22:01"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128031.html"
    },
    {
      "type": "Nozomi",
      "number": 497,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:51",
        "Shinagawa": "19:59",
        "Shin-Yokohama": "20:10",
        "Nagoya": "21:32",
        "Kyoto": "22:07",
        "Shin-Osaka": "22:21"
      },
      "arrivals": {
        "Shinagawa": "19:58",
        "Shin-Yokohama": "20:09",
        "Nagoya": "21:31",
        "Kyoto": "22:06"
      },
      "days": "088000000002000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177101.html"
    },
    {
      "type": "Nozomi",
      "number": 499,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:54",
        "Shinagawa": "20:01",
        "Shin-Yokohama": "20:13",
        "Nagoya": "21:35",
        "Kyoto": "22:11",
        "Shin-Osaka": "22:24"
      },
      "arrivals": {
        "Shinagawa": "20:00",
        "Shin-Yokohama": "20:12",
        "Nagoya": "21:33",
        "Kyoto": "22:09"
      },
      "days": "0b402cd0a346b53ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177081.html"
    },
    {
      "type": "Kodama",
      "number": 855,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "19:57",
        "Shinagawa": "20:04",
        "Shin-Yokohama": "20:15",
        "Odawara": "20:35",
        "Atami": "20:43",
        "Mishima": "20:54",
        "Shin-Fuji": "21:07",
        "Shizuoka": "21:23",
        "Kakegawa": "21:37",
        "Hamamatsu": "21:53",
        "Toyohashi": "22:06",
        "Mikawa-Anjo": "22:23",
        "Nagoya": "22:37",
        "Gifu-Hashima": "22:49",
        "Maibara": "23:07",
        "Kyoto": "23:27",
        "Shin-Osaka": "23:39"
      },
      "arrivals": {
        "Shinagawa": "20:03",
        "Shin-Yokohama": "20:14",
        "Odawara": "20:30",
        "Atami": "20:42",
        "Mishima": "20:50",
        "Shin-Fuji": "21:03",
        "Shizuoka": "21:18",
        "Kakegawa": "21:36",
        "Hamamatsu": "21:47",
        "Toyohashi": "22:04",
        "Mikawa-Anjo": "22:18",
        "Nagoya": "22:33",
        "Gifu-Hashima": "22:46",
        "Maibara": "23:01",
        "Kyoto": "23:25"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128631.html"
    },
    {
      "type": "Nozomi",
      "number": 89,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "20:00",
        "Shinagawa": "20:07",
        "Shin-Yokohama": "20:18",
        "Nagoya": "21:39",
        "Kyoto": "22:14",
        "Shin-Osaka": "22:29",
        "Shin-Kobe": "22:42",
        "Okayama": "23:14",
        "Fukuyama": "23:31",
        "Hiroshima": "23:54"
      },
      "arrivals": {
        "Shinagawa": "20:06",
        "Shin-Yokohama": "20:17",
        "Nagoya": "21:38",
        "Kyoto": "22:13",
        "Shin-Osaka": "22:27",
        "Shin-Kobe": "22:41",
        "Okayama": "23:13",
        "Fukuyama": "23:30"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062231.html"
    },
    {
      "type": "Nozomi",
      "number": 501,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:03",
        "Shinagawa": "20:10",
        "Shin-Yokohama": "20:21",
        "Nagoya": "21:43",
        "Kyoto": "22:17",
        "Shin-Osaka": "22:30"
      },
      "arrivals": {
        "Shinagawa": "20:09",
        "Shin-Yokohama": "20:20",
        "Nagoya": "21:42",
        "Kyoto": "22:16"
      },
      "days": "09000050a042110810000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176781.html"
    },
    {
      "type": "Nozomi",
      "number": 215,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "20:09",
        "Shinagawa": "20:17",
        "Shin-Yokohama": "20:29",
        "Nagoya": "21:48",
        "Kyoto": "22:23",
        "Shin-Osaka": "22:38",
        "Shin-Kobe": "22:51",
        "Okayama": "23:24",
        "Hiroshima": "23:59"
      },
      "arrivals": {
        "Shinagawa": "20:16",
        "Shin-Yokohama": "20:28",
        "Nagoya": "21:46",
        "Kyoto": "22:21",
        "Shin-Osaka": "22:36",
        "Shin-Kobe": "22:50",
        "Okayama": "23:23"
      },
      "days": "080000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176661.html"
    },
    {
      "type": "Nozomi",
      "number": 287,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:09",
        "Shinagawa": "20:17",
        "Shin-Yokohama": "20:29",
        "Nagoya": "21:48",
        "Kyoto": "22:23",
        "Shin-Osaka": "22:36"
      },
      "arrivals": {
        "Shinagawa": "20:16",
        "Shin-Yokohama": "20:28",
        "Nagoya": "21:46",
        "Kyoto": "22:21"
      },
      "days": "f7ffffffffffffffffffc",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128041.html"
    },
    {
      "type": "Hikari",
      "number": 663,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:12",
        "Shinagawa": "20:19",
        "Shin-Yokohama": "20:31",
        "Shizuoka": "21:15",
        "Hamamatsu": "21:39",
        "Toyohashi": "21:51",
        "Nagoya": "22:12",
        "Gifu-Hashima": "22:27",
        "Maibara": "22:42",
        "Kyoto": "23:02",
        "Shin-Osaka": "23:15"
      },
      "arrivals": {
        "Shinagawa": "20:18",
        "Shin-Yokohama": "20:30",
        "Shizuoka": "21:09",
        "Hamamatsu": "21:34",
        "Toyohashi": "21:50",
        "Nagoya": "22:11",
        "Gifu-Hashima": "22:21",
        "Maibara": "22:39",
        "Kyoto": "23:01"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062291.html"
    },
    {
      "type": "Nozomi",
      "number": 503,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:18",
        "Shinagawa": "20:25",
        "Shin-Yokohama": "20:37",
        "Nagoya": "21:54",
        "Kyoto": "22:29",
        "Shin-Osaka": "22:42"
      },
      "arrivals": {
        "Shinagawa": "20:24",
        "Shin-Yokohama": "20:36",
        "Nagoya": "21:53",
        "Kyoto": "22:28"
      },
      "days": "09002050a142913a14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176791.html"
    },
    {
      "type": "Nozomi",
      "number": 91,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "20:21",
        "Shinagawa": "20:28",
        "Shin-Yokohama": "20:39",
        "Nagoya": "21:57",
        "Kyoto": "22:32",
        "Shin-Osaka": "22:47",
        "Shin-Kobe": "23:00",
        "Himeji": "23:16",
        "Okayama": "23:35"
      },
      "arrivals": {
        "Shinagawa": "20:27",
        "Shin-Yokohama": "20:38",
        "Nagoya": "21:56",
        "Kyoto": "22:31",
        "Shin-Osaka": "22:45",
        "Shin-Kobe": "22:59",
        "Himeji": "23:15"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089151.html"
    },
    {
      "type": "Nozomi",
      "number": 505,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:24",
        "Shinagawa": "20:31",
        "Shin-Yokohama": "20:43",
        "Nagoya": "22:03",
        "Kyoto": "22:38",
        "Shin-Osaka": "22:51"
      },
      "arrivals": {
        "Shinagawa": "20:30",
        "Shin-Yokohama": "20:42",
        "Nagoya": "22:01",
        "Kyoto": "22:36"
      },
      "days": "080000000002810800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176801.html"
    },
    {
      "type": "Kodama",
      "number": 857,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "20:27",
        "Shinagawa": "20:34",
        "Shin-Yokohama": "20:45",
        "Odawara": "21:04",
        "Atami": "21:13",
        "Mishima": "21:24",
        "Shin-Fuji": "21:35",
        "Shizuoka": "21:51",
        "Kakegawa": "22:08",
        "Hamamatsu": "22:23",
        "Toyohashi": "22:41",
        "Mikawa-Anjo": "22:58",
        "Nagoya": "23:13"
      },
      "arrivals": {
        "Shinagawa": "20:33",
        "Shin-Yokohama": "20:44",
        "Odawara": "21:00",
        "Atami": "21:12",
        "Mishima": "21:19",
        "Shin-Fuji": "21:32",
        "Shizuoka": "21:46",
        "Kakegawa": "22:05",
        "Hamamatsu": "22:18",
        "Toyohashi": "22:35",
        "Mikawa-Anjo": "22:53"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128641.html"
    },
    {
      "type": "Nozomi",
      "number": 507,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:30",
        "Shinagawa": "20:37",
        "Shin-Yokohama": "20:48",
        "Nagoya": "22:08",
        "Kyoto": "22:43",
        "Shin-Osaka": "22:57"
      },
      "arrivals": {
        "Shinagawa": "20:36",
        "Shin-Yokohama": "20:47",
        "Nagoya": "22:06",
        "Kyoto": "22:42"
      },
      "days": "ffce6c72e7cfbf7abc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176811.html"
    },
    {
      "type": "Nozomi",
      "number": 93,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Okayama",
      "times": {
        "Tokyo": "20:39",
        "Shinagawa": "20:46",
        "Shin-Yokohama": "20:58",
        "Nagoya": "22:16",
        "Kyoto": "22:50",
        "Shin-Osaka": "23:05",
        "Shin-Kobe": "23:18",
        "Okayama": "23:49"
      },
      "arrivals": {
        "Shinagawa": "20:45",
        "Shin-Yokohama": "20:57",
        "Nagoya": "22:15",
        "Kyoto": "22:49",
        "Shin-Osaka": "23:03",
        "Shin-Kobe": "23:17"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089161.html"
    },
    {
      "type": "Nozomi",
      "number": 509,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:42",
        "Shinagawa": "20:49",
        "Shin-Yokohama": "21:00",
        "Nagoya": "22:18",
        "Kyoto": "22:53",
        "Shin-Osaka": "23:06"
      },
      "arrivals": {
        "Shinagawa": "20:48",
        "Shin-Yokohama": "20:59",
        "Nagoya": "22:17",
        "Kyoto": "22:52"
      },
      "days": "090000000000000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176821.html"
    },
    {
      "type": "Nozomi",
      "number": 511,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:48",
        "Shinagawa": "20:55",
        "Shin-Yokohama": "21:07",
        "Nagoya": "22:24",
        "Kyoto": "22:59",
        "Shin-Osaka": "23:12"
      },
      "arrivals": {
        "Shinagawa": "20:54",
        "Shin-Yokohama": "21:06",
        "Nagoya": "22:23",
        "Kyoto": "22:58"
      },
      "days": "0b002c70a342b13ab4000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176831.html"
    },
    {
      "type": "Kodama",
      "number": 907,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Mishima",
      "times": {
        "Tokyo": "20:51",
        "Shinagawa": "20:58",
        "Shin-Yokohama": "21:09",
        "Odawara": "21:29",
        "Atami": "21:37",
        "Mishima": "21:44"
      },
      "arrivals": {
        "Shinagawa": "20:57",
        "Shin-Yokohama": "21:08",
        "Odawara": "21:23",
        "Atami": "21:36"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128651.html"
    },
    {
      "type": "Nozomi",
      "number": 95,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Himeji",
      "times": {
        "Tokyo": "20:54",
        "Shinagawa": "21:01",
        "Shin-Yokohama": "21:12",
        "Nagoya": "22:30",
        "Kyoto": "23:05",
        "Shin-Osaka": "23:20",
        "Shin-Kobe": "23:33",
        "Nishi-Akashi": "23:41",
        "Himeji": "23:51"
      },
      "arrivals": {
        "Shinagawa": "21:00",
        "Shin-Yokohama": "21:11",
        "Nagoya": "22:29",
        "Kyoto": "23:03",
        "Shin-Osaka": "23:18",
        "Shin-Kobe": "23:32",
        "Nishi-Akashi": "23:40"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089171.html"
    },
    {
      "type": "Nozomi",
      "number": 513,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "20:57",
        "Shinagawa": "21:04",
        "Shin-Yokohama": "21:15",
        "Nagoya": "22:32",
        "Kyoto": "23:07",
        "Shin-Osaka": "23:21"
      },
      "arrivals": {
        "Shinagawa": "21:03",
        "Shin-Yokohama": "21:14",
        "Nagoya": "22:31",
        "Kyoto": "23:06"
      },
      "days": "3c0400000000000800000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176841.html"
    },
    {
      "type": "Nozomi",
      "number": 289,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:03",
        "Shinagawa": "21:10",
        "Shin-Yokohama": "21:22",
        "Nagoya": "22:40",
        "Kyoto": "23:15",
        "Shin-Osaka": "23:27"
      },
      "arrivals": {
        "Shinagawa": "21:09",
        "Shin-Yokohama": "21:21",
        "Nagoya": "22:39",
        "Kyoto": "23:14"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128051.html"
    },
    {
      "type": "Hikari",
      "number": 665,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "21:06",
        "Shinagawa": "21:13",
        "Shin-Yokohama": "21:24",
        "Shizuoka": "22:07",
        "Hamamatsu": "22:33",
        "Toyohashi": "22:45",
        "Nagoya": "23:04"
      },
      "arrivals": {
        "Shinagawa": "21:12",
        "Shin-Yokohama": "21:23",
        "Shizuoka": "22:02",
        "Hamamatsu": "22:26",
        "Toyohashi": "22:44"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/095/097801.html"
    },
    {
      "type": "Nozomi",
      "number": 515,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:09",
        "Shinagawa": "21:17",
        "Shin-Yokohama": "21:28",
        "Nagoya": "22:46",
        "Kyoto": "23:21",
        "Shin-Osaka": "23:33"
      },
      "arrivals": {
        "Shinagawa": "21:16",
        "Shin-Yokohama": "21:27",
        "Nagoya": "22:45",
        "Kyoto": "23:20"
      },
      "days": "3d0004608142913a14000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176851.html"
    },
    {
      "type": "Nozomi",
      "number": 291,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:12",
        "Shinagawa": "21:19",
        "Shin-Yokohama": "21:31",
        "Nagoya": "22:49",
        "Kyoto": "23:23",
        "Shin-Osaka": "23:36"
      },
      "arrivals": {
        "Shinagawa": "21:18",
        "Shin-Yokohama": "21:30",
        "Nagoya": "22:47",
        "Kyoto": "23:22"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128061.html"
    },
    {
      "type": "Kodama",
      "number": 909,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shizuoka",
      "times": {
        "Tokyo": "21:15",
        "Shinagawa": "21:22",
        "Shin-Yokohama": "21:34",
        "Odawara": "21:56",
        "Atami": "22:04",
        "Mishima": "22:15",
        "Shin-Fuji": "22:25",
        "Shizuoka": "22:36"
      },
      "arrivals": {
        "Shinagawa": "21:21",
        "Shin-Yokohama": "21:33",
        "Odawara": "21:50",
        "Atami": "22:03",
        "Mishima": "22:11",
        "Shin-Fuji": "22:24"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128661.html"
    },
    {
      "type": "Nozomi",
      "number": 517,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:21",
        "Shinagawa": "21:28",
        "Shin-Yokohama": "21:39",
        "Nagoya": "22:55",
        "Kyoto": "23:30",
        "Shin-Osaka": "23:43"
      },
      "arrivals": {
        "Shinagawa": "21:27",
        "Shin-Yokohama": "21:38",
        "Nagoya": "22:54",
        "Kyoto": "23:29"
      },
      "days": "ffcfe672ffdfbbfffc000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176861.html"
    },
    {
      "type": "Nozomi",
      "number": 293,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:24",
        "Shinagawa": "21:31",
        "Shin-Yokohama": "21:42",
        "Nagoya": "22:58",
        "Kyoto": "23:32",
        "Shin-Osaka": "23:45"
      },
      "arrivals": {
        "Shinagawa": "21:30",
        "Shin-Yokohama": "21:41",
        "Nagoya": "22:57",
        "Kyoto": "23:31"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128071.html"
    },
    {
      "type": "Nozomi",
      "number": 519,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "21:30",
        "Shinagawa": "21:37",
        "Shin-Yokohama": "21:49",
        "Nagoya": "23:07",
        "Kyoto": "23:42",
        "Shin-Osaka": "23:54"
      },
      "arrivals": {
        "Shinagawa": "21:36",
        "Shin-Yokohama": "21:48",
        "Nagoya": "23:06",
        "Kyoto": "23:41"
      },
      "days": "080000000040000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176871.html"
    },
    {
      "type": "Hikari",
      "number": 667,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "21:33",
        "Shinagawa": "21:40",
        "Shin-Yokohama": "21:52",
        "Shizuoka": "22:30",
        "Hamamatsu": "22:51",
        "Toyohashi": "23:03",
        "Nagoya": "23:24"
      },
      "arrivals": {
        "Shinagawa": "21:39",
        "Shin-Yokohama": "21:51",
        "Shizuoka": "22:29",
        "Hamamatsu": "22:50",
        "Toyohashi": "23:02"
      },
      "days": "1e043cf0e1c39f1e9c000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102841.html"
    },
    {
      "type": "Kodama",
      "number": 911,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hamamatsu",
      "times": {
        "Tokyo": "21:45",
        "Shinagawa": "21:52",
        "Shin-Yokohama": "22:03",
        "Odawara": "22:19",
        "Atami": "22:27",
        "Mishima": "22:35",
        "Shin-Fuji": "22:48",
        "Shizuoka": "23:01",
        "Kakegawa": "23:15",
        "Hamamatsu": "23:25"
      },
      "arrivals": {
        "Shinagawa": "21:51",
        "Shin-Yokohama": "22:02",
        "Odawara": "22:18",
        "Atami": "22:26",
        "Mishima": "22:34",
        "Shin-Fuji": "22:43",
        "Shizuoka": "23:00",
        "Kakegawa": "23:14"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128671.html"
    },
    {
      "type": "Nozomi",
      "number": 549,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "22:00",
        "Shinagawa": "22:07",
        "Shin-Yokohama": "22:18",
        "Nagoya": "23:33"
      },
      "arrivals": {
        "Shinagawa": "22:06",
        "Shin-Yokohama": "22:17"
      },
      "days": "0a042c50a142950a94000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176891.html"
    },
    {
      "type": "Hikari",
      "number": 669,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Nagoya",
      "times": {
        "Tokyo": "22:03",
        "Shinagawa": "22:10",
        "Shin-Yokohama": "22:21",
        "Shizuoka": "22:57",
        "Hamamatsu": "23:18",
        "Toyohashi": "23:30",
        "Nagoya": "23:49"
      },
      "arrivals": {
        "Shinagawa": "22:09",
        "Shin-Yokohama": "22:20",
        "Shizuoka": "22:56",
        "Hamamatsu": "23:17",
        "Toyohashi": "23:29"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062151.html"
    },
    {
      "type": "Kodama",
      "number": 913,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shizuoka",
      "times": {
        "Tokyo": "22:12",
        "Shinagawa": "22:19",
        "Shin-Yokohama": "22:30",
        "Odawara": "22:45",
        "Atami": "22:54",
        "Mishima": "23:02",
        "Shin-Fuji": "23:11",
        "Shizuoka": "23:22"
      },
      "arrivals": {
        "Shinagawa": "22:18",
        "Shin-Yokohama": "22:29",
        "Odawara": "22:44",
        "Atami": "22:53",
        "Mishima": "23:01",
        "Shin-Fuji": "23:10"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128681.html"
    },
    {
      "type": "Kodama",
      "number": 915,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Mishima",
      "times": {
        "Tokyo": "22:48",
        "Shinagawa": "22:55",
        "Shin-Yokohama": "23:07",
        "Odawara": "23:22",
        "Atami": "23:32",
        "Mishima": "23:39"
      },
      "arrivals": {
        "Shinagawa": "22:54",
        "Shin-Yokohama": "23:06",
        "Odawara": "23:21",
        "Atami": "23:31"
      },
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128691.html"
    },
    {
      "type": "Kodama",
      "number": 901,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Mishima",
      "times": {
        "Tokyo": "17:36",
        "Shinagawa": "17:43",
        "Shin-Yokohama": "17:55",
        "Odawara": "18:14",
        "Atami": "18:22",
        "Mishima": "18:29"
      },
      "arrivals": {
        "Shinagawa": "17:42",
        "Shin-Yokohama": "17:54",
        "Odawara": "18:09",
        "Atami": "18:21"
      },
      "days": "027c0c102040890284000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/125/128561.html"
    },
    {
      "type": "Kodama",
      "number": 924,
      "direction": "east",
      "originStation": "Mishima",
      "destination": "Tokyo",
      "times": {
        "Mishima": "10:15",
        "Atami": "10:23",
        "Odawara": "10:35",
        "Shin-Yokohama": "10:51",
        "Shinagawa": "11:02",
        "Tokyo": "11:09"
      },
      "arrivals": {
        "Atami": "10:22",
        "Odawara": "10:30",
        "Shin-Yokohama": "10:50",
        "Shinagawa": "11:01"
      },
      "days": "06ce182040810a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177071.html"
    },
    {
      "type": "Nozomi",
      "number": 97,
      "direction": "west",
      "originStation": "Shin-Yokohama",
      "destination": "Hakata",
      "times": {
        "Shin-Yokohama": "06:03",
        "Nagoya": "07:19",
        "Kyoto": "07:53",
        "Shin-Osaka": "08:09",
        "Shin-Kobe": "08:22",
        "Okayama": "08:56",
        "Hiroshima": "09:33",
        "Shin-Yamaguchi": "10:05",
        "Kokura": "10:24",
        "Hakata": "10:40"
      },
      "arrivals": {
        "Nagoya": "07:18",
        "Kyoto": "07:52",
        "Shin-Osaka": "08:06",
        "Shin-Kobe": "08:21",
        "Okayama": "08:55",
        "Hiroshima": "09:32",
        "Shin-Yamaguchi": "10:04",
        "Kokura": "10:23"
      },
      "days": "06ce10000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/100/102861.html"
    },
    {
      "type": "Nozomi",
      "number": 110,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:15",
        "Okayama": "06:54",
        "Himeji": "07:14",
        "Shin-Kobe": "07:30",
        "Shin-Osaka": "07:45",
        "Kyoto": "08:01",
        "Nagoya": "08:36",
        "Shin-Yokohama": "09:57",
        "Shinagawa": "10:09",
        "Tokyo": "10:15"
      },
      "arrivals": {
        "Okayama": "06:53",
        "Himeji": "07:13",
        "Shin-Kobe": "07:29",
        "Shin-Osaka": "07:43",
        "Kyoto": "07:59",
        "Nagoya": "08:34",
        "Shin-Yokohama": "09:56",
        "Shinagawa": "10:08"
      },
      "days": "06c010000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089621.html"
    },
    {
      "type": "Nozomi",
      "number": 112,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "06:54",
        "Fukuyama": "07:17",
        "Okayama": "07:34",
        "Shin-Kobe": "08:06",
        "Shin-Osaka": "08:22",
        "Kyoto": "08:36",
        "Nagoya": "09:12",
        "Shin-Yokohama": "10:33",
        "Shinagawa": "10:44",
        "Tokyo": "10:51"
      },
      "arrivals": {
        "Fukuyama": "07:17",
        "Okayama": "07:33",
        "Shin-Kobe": "08:05",
        "Shin-Osaka": "08:19",
        "Kyoto": "08:35",
        "Nagoya": "09:10",
        "Shin-Yokohama": "10:32",
        "Shinagawa": "10:43"
      },
      "days": "07e010000000008400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176901.html"
    },
    {
      "type": "Nozomi",
      "number": 120,
      "direction": "east",
      "originStation": "Okayama",
      "destination": "Tokyo",
      "times": {
        "Okayama": "09:46",
        "Shin-Kobe": "10:19",
        "Shin-Osaka": "10:33",
        "Kyoto": "10:48",
        "Nagoya": "11:23",
        "Shin-Yokohama": "12:46",
        "Shinagawa": "12:57",
        "Tokyo": "13:03"
      },
      "arrivals": {
        "Shin-Kobe": "10:18",
        "Shin-Osaka": "10:31",
        "Kyoto": "10:46",
        "Nagoya": "11:22",
        "Shin-Yokohama": "12:45",
        "Shinagawa": "12:56"
      },
      "days": "06c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176911.html"
    },
    {
      "type": "Nozomi",
      "number": 123,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "07:45",
        "Shinagawa": "07:53",
        "Shin-Yokohama": "08:05",
        "Nagoya": "09:24",
        "Kyoto": "09:59",
        "Shin-Osaka": "10:14",
        "Shin-Kobe": "10:27",
        "Okayama": "10:59",
        "Hiroshima": "11:36"
      },
      "arrivals": {
        "Shinagawa": "07:52",
        "Shin-Yokohama": "08:04",
        "Nagoya": "09:23",
        "Kyoto": "09:57",
        "Shin-Osaka": "10:12",
        "Shin-Kobe": "10:26",
        "Okayama": "10:58"
      },
      "days": "07ef10004000080608000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176631.html"
    },
    {
      "type": "Nozomi",
      "number": 125,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "07:54",
        "Shinagawa": "08:01",
        "Shin-Yokohama": "08:13",
        "Nagoya": "09:35",
        "Kyoto": "10:11",
        "Shin-Osaka": "10:26",
        "Shin-Kobe": "10:39",
        "Okayama": "11:14",
        "Hiroshima": "11:50",
        "Kokura": "12:39",
        "Hakata": "12:55"
      },
      "arrivals": {
        "Shinagawa": "08:00",
        "Shin-Yokohama": "08:12",
        "Nagoya": "09:34",
        "Kyoto": "10:09",
        "Shin-Osaka": "10:24",
        "Shin-Kobe": "10:38",
        "Okayama": "11:13",
        "Hiroshima": "11:49",
        "Kokura": "12:38"
      },
      "days": "07e000000000400000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089391.html"
    },
    {
      "type": "Nozomi",
      "number": 126,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "08:45",
        "Kokura": "09:01",
        "Shin-Yamaguchi": "09:21",
        "Hiroshima": "09:53",
        "Okayama": "10:29",
        "Shin-Kobe": "11:01",
        "Shin-Osaka": "11:15",
        "Kyoto": "11:30",
        "Nagoya": "12:06",
        "Shin-Yokohama": "13:27",
        "Shinagawa": "13:39",
        "Tokyo": "13:45"
      },
      "arrivals": {
        "Kokura": "09:00",
        "Shin-Yamaguchi": "09:20",
        "Hiroshima": "09:52",
        "Okayama": "10:28",
        "Shin-Kobe": "11:00",
        "Shin-Osaka": "11:13",
        "Kyoto": "11:29",
        "Nagoya": "12:04",
        "Shin-Yokohama": "13:26",
        "Shinagawa": "13:38"
      },
      "days": "0fe012210481080608000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075861.html"
    },
    {
      "type": "Nozomi",
      "number": 133,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "08:54",
        "Shinagawa": "09:01",
        "Shin-Yokohama": "09:13",
        "Nagoya": "10:35",
        "Kyoto": "11:11",
        "Shin-Osaka": "11:26",
        "Shin-Kobe": "11:39",
        "Okayama": "12:14",
        "Hiroshima": "12:50",
        "Kokura": "13:39",
        "Hakata": "13:55"
      },
      "arrivals": {
        "Shinagawa": "09:00",
        "Shin-Yokohama": "09:12",
        "Nagoya": "10:34",
        "Kyoto": "11:09",
        "Shin-Osaka": "11:24",
        "Shin-Kobe": "11:38",
        "Okayama": "12:13",
        "Hiroshima": "12:49",
        "Kokura": "13:38"
      },
      "days": "06e000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/065/067881.html"
    },
    {
      "type": "Nozomi",
      "number": 136,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:00",
        "Kokura": "10:16",
        "Shin-Yamaguchi": "10:36",
        "Hiroshima": "11:08",
        "Okayama": "11:46",
        "Shin-Kobe": "12:19",
        "Shin-Osaka": "12:33",
        "Kyoto": "12:48",
        "Nagoya": "13:23",
        "Shin-Yokohama": "14:46",
        "Shinagawa": "14:57",
        "Tokyo": "15:03"
      },
      "arrivals": {
        "Kokura": "10:15",
        "Shin-Yamaguchi": "10:35",
        "Hiroshima": "11:07",
        "Okayama": "11:45",
        "Shin-Kobe": "12:18",
        "Shin-Osaka": "12:31",
        "Kyoto": "12:46",
        "Nagoya": "13:22",
        "Shin-Yokohama": "14:45",
        "Shinagawa": "14:56"
      },
      "days": "0fff100000000a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089571.html"
    },
    {
      "type": "Nozomi",
      "number": 137,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:21",
        "Shinagawa": "09:28",
        "Shin-Yokohama": "09:39",
        "Nagoya": "10:58",
        "Kyoto": "11:33",
        "Shin-Osaka": "11:50",
        "Shin-Kobe": "12:03",
        "Himeji": "12:19",
        "Okayama": "12:40",
        "Hiroshima": "13:16",
        "Kokura": "14:03",
        "Hakata": "14:18"
      },
      "arrivals": {
        "Shinagawa": "09:27",
        "Shin-Yokohama": "09:38",
        "Nagoya": "10:56",
        "Kyoto": "11:32",
        "Shin-Osaka": "11:48",
        "Shin-Kobe": "12:02",
        "Himeji": "12:18",
        "Okayama": "12:39",
        "Hiroshima": "13:15",
        "Kokura": "14:02"
      },
      "days": "07cf000000000a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062761.html"
    },
    {
      "type": "Nozomi",
      "number": 137,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "09:21",
        "Shinagawa": "09:28",
        "Shin-Yokohama": "09:39",
        "Nagoya": "10:58",
        "Kyoto": "11:33",
        "Shin-Osaka": "11:50",
        "Shin-Kobe": "12:03",
        "Himeji": "12:19",
        "Okayama": "12:40",
        "Hiroshima": "13:15"
      },
      "arrivals": {
        "Shinagawa": "09:27",
        "Shin-Yokohama": "09:38",
        "Nagoya": "10:56",
        "Kyoto": "11:32",
        "Shin-Osaka": "11:48",
        "Shin-Kobe": "12:02",
        "Himeji": "12:18",
        "Okayama": "12:39"
      },
      "days": "083010000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062751.html"
    },
    {
      "type": "Nozomi",
      "number": 140,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "11:29",
        "Okayama": "12:05",
        "Himeji": "12:26",
        "Shin-Kobe": "12:42",
        "Shin-Osaka": "12:57",
        "Kyoto": "13:13",
        "Nagoya": "13:49",
        "Shin-Yokohama": "15:07",
        "Shinagawa": "15:18",
        "Tokyo": "15:24"
      },
      "arrivals": {
        "Okayama": "12:04",
        "Himeji": "12:25",
        "Shin-Kobe": "12:41",
        "Shin-Osaka": "12:55",
        "Kyoto": "13:11",
        "Nagoya": "13:47",
        "Shin-Yokohama": "15:06",
        "Shinagawa": "15:17"
      },
      "days": "002b00000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176941.html"
    },
    {
      "type": "Nozomi",
      "number": 140,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:27",
        "Kokura": "10:43",
        "Hiroshima": "11:29",
        "Okayama": "12:05",
        "Himeji": "12:26",
        "Shin-Kobe": "12:42",
        "Shin-Osaka": "12:57",
        "Kyoto": "13:13",
        "Nagoya": "13:49",
        "Shin-Yokohama": "15:07",
        "Shinagawa": "15:18",
        "Tokyo": "15:24"
      },
      "arrivals": {
        "Kokura": "10:42",
        "Hiroshima": "11:28",
        "Okayama": "12:04",
        "Himeji": "12:25",
        "Shin-Kobe": "12:41",
        "Shin-Osaka": "12:55",
        "Kyoto": "13:11",
        "Nagoya": "13:47",
        "Shin-Yokohama": "15:06",
        "Shinagawa": "15:17"
      },
      "days": "07c400000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075882.html"
    },
    {
      "type": "Nozomi",
      "number": 141,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "09:45",
        "Shinagawa": "09:53",
        "Shin-Yokohama": "10:05",
        "Nagoya": "11:24",
        "Kyoto": "11:59",
        "Shin-Osaka": "12:14",
        "Shin-Kobe": "12:27",
        "Okayama": "12:59",
        "Hiroshima": "13:38",
        "Shin-Yamaguchi": "14:09",
        "Kokura": "14:29",
        "Hakata": "14:45"
      },
      "arrivals": {
        "Shinagawa": "09:52",
        "Shin-Yokohama": "10:04",
        "Nagoya": "11:23",
        "Kyoto": "11:57",
        "Shin-Osaka": "12:12",
        "Shin-Kobe": "12:26",
        "Okayama": "12:58",
        "Hiroshima": "13:37",
        "Shin-Yamaguchi": "14:08",
        "Kokura": "14:28"
      },
      "days": "07ee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062771.html"
    },
    {
      "type": "Nozomi",
      "number": 142,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "10:42",
        "Kokura": "10:58",
        "Tokuyama": "11:27",
        "Hiroshima": "11:49",
        "Okayama": "12:28",
        "Shin-Kobe": "13:01",
        "Shin-Osaka": "13:15",
        "Kyoto": "13:30",
        "Nagoya": "14:06",
        "Shin-Yokohama": "15:27",
        "Shinagawa": "15:39",
        "Tokyo": "15:45"
      },
      "arrivals": {
        "Kokura": "10:57",
        "Tokuyama": "11:26",
        "Hiroshima": "11:48",
        "Okayama": "12:27",
        "Shin-Kobe": "13:00",
        "Shin-Osaka": "13:13",
        "Kyoto": "13:29",
        "Nagoya": "14:04",
        "Shin-Yokohama": "15:26",
        "Shinagawa": "15:38"
      },
      "days": "000f00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089591.html"
    },
    {
      "type": "Nozomi",
      "number": 144,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:00",
        "Kokura": "11:16",
        "Shin-Yamaguchi": "11:36",
        "Hiroshima": "12:08",
        "Okayama": "12:46",
        "Shin-Kobe": "13:19",
        "Shin-Osaka": "13:33",
        "Kyoto": "13:48",
        "Nagoya": "14:23",
        "Shin-Yokohama": "15:46",
        "Shinagawa": "15:57",
        "Tokyo": "16:03"
      },
      "arrivals": {
        "Kokura": "11:15",
        "Shin-Yamaguchi": "11:35",
        "Hiroshima": "12:07",
        "Okayama": "12:45",
        "Shin-Kobe": "13:18",
        "Shin-Osaka": "13:31",
        "Kyoto": "13:46",
        "Nagoya": "14:22",
        "Shin-Yokohama": "15:45",
        "Shinagawa": "15:56"
      },
      "days": "0fff00000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062931.html"
    },
    {
      "type": "Nozomi",
      "number": 145,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:21",
        "Shinagawa": "10:28",
        "Shin-Yokohama": "10:39",
        "Nagoya": "11:58",
        "Kyoto": "12:33",
        "Shin-Osaka": "12:50",
        "Shin-Kobe": "13:03",
        "Himeji": "13:19",
        "Okayama": "13:40",
        "Hiroshima": "14:16",
        "Kokura": "15:03",
        "Hakata": "15:18"
      },
      "arrivals": {
        "Shinagawa": "10:27",
        "Shin-Yokohama": "10:38",
        "Nagoya": "11:56",
        "Kyoto": "12:32",
        "Shin-Osaka": "12:48",
        "Shin-Kobe": "13:02",
        "Himeji": "13:18",
        "Okayama": "13:39",
        "Hiroshima": "14:15",
        "Kokura": "15:02"
      },
      "days": "02fe00000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062811.html"
    },
    {
      "type": "Nozomi",
      "number": 145,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "10:21",
        "Shinagawa": "10:28",
        "Shin-Yokohama": "10:39",
        "Nagoya": "11:58",
        "Kyoto": "12:33",
        "Shin-Osaka": "12:50",
        "Shin-Kobe": "13:03",
        "Himeji": "13:19",
        "Okayama": "13:40",
        "Hiroshima": "14:15"
      },
      "arrivals": {
        "Shinagawa": "10:27",
        "Shin-Yokohama": "10:38",
        "Nagoya": "11:56",
        "Kyoto": "12:32",
        "Shin-Osaka": "12:48",
        "Shin-Kobe": "13:02",
        "Himeji": "13:18",
        "Okayama": "13:39"
      },
      "days": "0d0100000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062801.html"
    },
    {
      "type": "Nozomi",
      "number": 148,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "11:27",
        "Kokura": "11:43",
        "Hiroshima": "12:29",
        "Okayama": "13:05",
        "Himeji": "13:26",
        "Shin-Kobe": "13:42",
        "Shin-Osaka": "13:57",
        "Kyoto": "14:13",
        "Nagoya": "14:49",
        "Shin-Yokohama": "16:07",
        "Shinagawa": "16:18",
        "Tokyo": "16:24"
      },
      "arrivals": {
        "Kokura": "11:42",
        "Hiroshima": "12:28",
        "Okayama": "13:04",
        "Himeji": "13:25",
        "Shin-Kobe": "13:41",
        "Shin-Osaka": "13:55",
        "Kyoto": "14:11",
        "Nagoya": "14:47",
        "Shin-Yokohama": "16:06",
        "Shinagawa": "16:17"
      },
      "days": "06ee00810000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062971.html"
    },
    {
      "type": "Nozomi",
      "number": 148,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "12:29",
        "Okayama": "13:05",
        "Himeji": "13:26",
        "Shin-Kobe": "13:42",
        "Shin-Osaka": "13:57",
        "Kyoto": "14:13",
        "Nagoya": "14:49",
        "Shin-Yokohama": "16:07",
        "Shinagawa": "16:18",
        "Tokyo": "16:24"
      },
      "arrivals": {
        "Okayama": "13:04",
        "Himeji": "13:25",
        "Shin-Kobe": "13:41",
        "Shin-Osaka": "13:55",
        "Kyoto": "14:11",
        "Nagoya": "14:47",
        "Shin-Yokohama": "16:06",
        "Shinagawa": "16:17"
      },
      "days": "090100000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062951.html"
    },
    {
      "type": "Nozomi",
      "number": 149,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "10:45",
        "Shinagawa": "10:53",
        "Shin-Yokohama": "11:05",
        "Nagoya": "12:24",
        "Kyoto": "12:59",
        "Shin-Osaka": "13:14",
        "Shin-Kobe": "13:27",
        "Okayama": "13:59",
        "Hiroshima": "14:38",
        "Shin-Yamaguchi": "15:09",
        "Kokura": "15:29",
        "Hakata": "15:45"
      },
      "arrivals": {
        "Shinagawa": "10:52",
        "Shin-Yokohama": "11:04",
        "Nagoya": "12:23",
        "Kyoto": "12:57",
        "Shin-Osaka": "13:12",
        "Shin-Kobe": "13:26",
        "Okayama": "13:58",
        "Hiroshima": "14:37",
        "Shin-Yamaguchi": "15:08",
        "Kokura": "15:28"
      },
      "days": "0dac00000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089421.html"
    },
    {
      "type": "Nozomi",
      "number": 149,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "10:45",
        "Shinagawa": "10:53",
        "Shin-Yokohama": "11:05",
        "Nagoya": "12:24",
        "Kyoto": "12:59",
        "Shin-Osaka": "13:14",
        "Shin-Kobe": "13:27",
        "Okayama": "13:59",
        "Hiroshima": "14:37"
      },
      "arrivals": {
        "Shinagawa": "10:52",
        "Shin-Yokohama": "11:04",
        "Nagoya": "12:23",
        "Kyoto": "12:57",
        "Shin-Osaka": "13:12",
        "Shin-Kobe": "13:26",
        "Okayama": "13:58"
      },
      "days": "024200000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062841.html"
    },
    {
      "type": "Nozomi",
      "number": 151,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:00",
        "Shinagawa": "11:07",
        "Shin-Yokohama": "11:18",
        "Nagoya": "12:41",
        "Kyoto": "13:16",
        "Shin-Osaka": "13:32",
        "Shin-Kobe": "13:45",
        "Okayama": "14:18",
        "Hiroshima": "14:56",
        "Tokuyama": "15:19",
        "Kokura": "15:47",
        "Hakata": "16:03"
      },
      "arrivals": {
        "Shinagawa": "11:06",
        "Shin-Yokohama": "11:17",
        "Nagoya": "12:39",
        "Kyoto": "13:15",
        "Shin-Osaka": "13:30",
        "Shin-Kobe": "13:44",
        "Okayama": "14:17",
        "Hiroshima": "14:55",
        "Tokuyama": "15:18",
        "Kokura": "15:46"
      },
      "days": "07ee00010000010480000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047681.html"
    },
    {
      "type": "Nozomi",
      "number": 152,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "12:00",
        "Kokura": "12:16",
        "Shin-Yamaguchi": "12:36",
        "Hiroshima": "13:08",
        "Okayama": "13:46",
        "Shin-Kobe": "14:19",
        "Shin-Osaka": "14:33",
        "Kyoto": "14:48",
        "Nagoya": "15:22",
        "Shin-Yokohama": "16:41",
        "Shinagawa": "16:53",
        "Tokyo": "17:00"
      },
      "arrivals": {
        "Kokura": "12:15",
        "Shin-Yamaguchi": "12:35",
        "Hiroshima": "13:07",
        "Okayama": "13:45",
        "Shin-Kobe": "14:18",
        "Shin-Osaka": "14:31",
        "Kyoto": "14:46",
        "Nagoya": "15:21",
        "Shin-Yokohama": "16:40",
        "Shinagawa": "16:52"
      },
      "days": "02ef00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/050/054491.html"
    },
    {
      "type": "Nozomi",
      "number": 153,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:21",
        "Shinagawa": "11:28",
        "Shin-Yokohama": "11:39",
        "Nagoya": "12:58",
        "Kyoto": "13:33",
        "Shin-Osaka": "13:50",
        "Shin-Kobe": "14:03",
        "Himeji": "14:19",
        "Okayama": "14:40",
        "Hiroshima": "15:16",
        "Kokura": "16:03",
        "Hakata": "16:18"
      },
      "arrivals": {
        "Shinagawa": "11:27",
        "Shin-Yokohama": "11:38",
        "Nagoya": "12:56",
        "Kyoto": "13:32",
        "Shin-Osaka": "13:48",
        "Shin-Kobe": "14:02",
        "Himeji": "14:18",
        "Okayama": "14:39",
        "Hiroshima": "15:15",
        "Kokura": "16:02"
      },
      "days": "02df00000000080000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062851.html"
    },
    {
      "type": "Nozomi",
      "number": 153,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "11:21",
        "Shinagawa": "11:28",
        "Shin-Yokohama": "11:39",
        "Nagoya": "12:58",
        "Kyoto": "13:33",
        "Shin-Osaka": "13:50",
        "Shin-Kobe": "14:03",
        "Himeji": "14:19",
        "Okayama": "14:40",
        "Hiroshima": "15:15"
      },
      "arrivals": {
        "Shinagawa": "11:27",
        "Shin-Yokohama": "11:38",
        "Nagoya": "12:56",
        "Kyoto": "13:32",
        "Shin-Osaka": "13:48",
        "Shin-Kobe": "14:02",
        "Himeji": "14:18",
        "Okayama": "14:39"
      },
      "days": "052000000080000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047691.html"
    },
    {
      "type": "Nozomi",
      "number": 157,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "11:42",
        "Shinagawa": "11:49",
        "Shin-Yokohama": "12:00",
        "Nagoya": "13:23",
        "Kyoto": "13:59",
        "Shin-Osaka": "14:14",
        "Shin-Kobe": "14:27",
        "Okayama": "14:59",
        "Hiroshima": "15:38",
        "Shin-Yamaguchi": "16:09",
        "Kokura": "16:29",
        "Hakata": "16:45"
      },
      "arrivals": {
        "Shinagawa": "11:48",
        "Shin-Yokohama": "11:59",
        "Nagoya": "13:22",
        "Kyoto": "13:57",
        "Shin-Osaka": "14:12",
        "Shin-Kobe": "14:26",
        "Okayama": "14:58",
        "Hiroshima": "15:37",
        "Shin-Yamaguchi": "16:08",
        "Kokura": "16:28"
      },
      "days": "07ee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062871.html"
    },
    {
      "type": "Nozomi",
      "number": 159,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "12:00",
        "Shinagawa": "12:07",
        "Shin-Yokohama": "12:18",
        "Nagoya": "13:41",
        "Kyoto": "14:16",
        "Shin-Osaka": "14:32",
        "Shin-Kobe": "14:45",
        "Okayama": "15:18",
        "Hiroshima": "15:55"
      },
      "arrivals": {
        "Shinagawa": "12:06",
        "Shin-Yokohama": "12:17",
        "Nagoya": "13:39",
        "Kyoto": "14:15",
        "Shin-Osaka": "14:30",
        "Shin-Kobe": "14:44",
        "Okayama": "15:17"
      },
      "days": "0acc00000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047701.html"
    },
    {
      "type": "Nozomi",
      "number": 159,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:00",
        "Shinagawa": "12:07",
        "Shin-Yokohama": "12:18",
        "Nagoya": "13:41",
        "Kyoto": "14:16",
        "Shin-Osaka": "14:32",
        "Shin-Kobe": "14:45",
        "Okayama": "15:18",
        "Hiroshima": "15:56",
        "Tokuyama": "16:19",
        "Kokura": "16:47",
        "Hakata": "17:03"
      },
      "arrivals": {
        "Shinagawa": "12:06",
        "Shin-Yokohama": "12:17",
        "Nagoya": "13:39",
        "Kyoto": "14:15",
        "Shin-Osaka": "14:30",
        "Shin-Kobe": "14:44",
        "Okayama": "15:17",
        "Hiroshima": "15:55",
        "Tokuyama": "16:18",
        "Kokura": "16:46"
      },
      "days": "042200000000000080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/176681.html"
    },
    {
      "type": "Nozomi",
      "number": 160,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:00",
        "Kokura": "13:16",
        "Shin-Yamaguchi": "13:36",
        "Hiroshima": "14:08",
        "Okayama": "14:46",
        "Shin-Kobe": "15:19",
        "Shin-Osaka": "15:33",
        "Kyoto": "15:48",
        "Nagoya": "16:22",
        "Shin-Yokohama": "17:41",
        "Shinagawa": "17:53",
        "Tokyo": "18:00"
      },
      "arrivals": {
        "Kokura": "13:15",
        "Shin-Yamaguchi": "13:35",
        "Hiroshima": "14:07",
        "Okayama": "14:45",
        "Shin-Kobe": "15:18",
        "Shin-Osaka": "15:31",
        "Kyoto": "15:46",
        "Nagoya": "16:21",
        "Shin-Yokohama": "17:40",
        "Shinagawa": "17:52"
      },
      "days": "0fee00000000010380000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027601.html"
    },
    {
      "type": "Nozomi",
      "number": 160,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "14:08",
        "Okayama": "14:46",
        "Shin-Kobe": "15:19",
        "Shin-Osaka": "15:33",
        "Kyoto": "15:48",
        "Nagoya": "16:22",
        "Shin-Yokohama": "17:41",
        "Shinagawa": "17:53",
        "Tokyo": "18:00"
      },
      "arrivals": {
        "Okayama": "14:45",
        "Shin-Kobe": "15:18",
        "Shin-Osaka": "15:31",
        "Kyoto": "15:46",
        "Nagoya": "16:21",
        "Shin-Yokohama": "17:40",
        "Shinagawa": "17:52"
      },
      "days": "000000400000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/075/075841.html"
    },
    {
      "type": "Nozomi",
      "number": 161,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:21",
        "Shinagawa": "12:28",
        "Shin-Yokohama": "12:39",
        "Nagoya": "13:58",
        "Kyoto": "14:33",
        "Shin-Osaka": "14:50",
        "Shin-Kobe": "15:03",
        "Himeji": "15:19",
        "Okayama": "15:40",
        "Hiroshima": "16:16",
        "Kokura": "17:03",
        "Hakata": "17:18"
      },
      "arrivals": {
        "Shinagawa": "12:27",
        "Shin-Yokohama": "12:38",
        "Nagoya": "13:56",
        "Kyoto": "14:32",
        "Shin-Osaka": "14:48",
        "Shin-Kobe": "15:02",
        "Himeji": "15:18",
        "Okayama": "15:39",
        "Hiroshima": "16:15",
        "Kokura": "17:02"
      },
      "days": "02d000000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089431.html"
    },
    {
      "type": "Nozomi",
      "number": 161,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "12:21",
        "Shinagawa": "12:28",
        "Shin-Yokohama": "12:39",
        "Nagoya": "13:58",
        "Kyoto": "14:33",
        "Shin-Osaka": "14:50",
        "Shin-Kobe": "15:03",
        "Himeji": "15:19",
        "Okayama": "15:40",
        "Hiroshima": "16:15"
      },
      "arrivals": {
        "Shinagawa": "12:27",
        "Shin-Yokohama": "12:38",
        "Nagoya": "13:56",
        "Kyoto": "14:32",
        "Shin-Osaka": "14:48",
        "Shin-Kobe": "15:02",
        "Himeji": "15:18",
        "Okayama": "15:39"
      },
      "days": "152000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062881.html"
    },
    {
      "type": "Nozomi",
      "number": 164,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:18",
        "Kokura": "13:35",
        "Hiroshima": "14:22",
        "Okayama": "15:02",
        "Shin-Kobe": "15:37",
        "Shin-Osaka": "15:51",
        "Kyoto": "16:06",
        "Nagoya": "16:41",
        "Shin-Yokohama": "18:03",
        "Shinagawa": "18:14",
        "Tokyo": "18:21"
      },
      "arrivals": {
        "Kokura": "13:34",
        "Hiroshima": "14:21",
        "Okayama": "15:01",
        "Shin-Kobe": "15:36",
        "Shin-Osaka": "15:49",
        "Kyoto": "16:04",
        "Nagoya": "16:40",
        "Shin-Yokohama": "18:02",
        "Shinagawa": "18:13"
      },
      "days": "000e00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027531.html"
    },
    {
      "type": "Nozomi",
      "number": 165,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "12:42",
        "Shinagawa": "12:49",
        "Shin-Yokohama": "13:00",
        "Nagoya": "14:23",
        "Kyoto": "14:59",
        "Shin-Osaka": "15:14",
        "Shin-Kobe": "15:27",
        "Okayama": "15:59",
        "Hiroshima": "16:38",
        "Shin-Yamaguchi": "17:09",
        "Kokura": "17:29",
        "Hakata": "17:45"
      },
      "arrivals": {
        "Shinagawa": "12:48",
        "Shin-Yokohama": "12:59",
        "Nagoya": "14:22",
        "Kyoto": "14:57",
        "Shin-Osaka": "15:12",
        "Shin-Kobe": "15:26",
        "Okayama": "15:58",
        "Hiroshima": "16:37",
        "Shin-Yamaguchi": "17:08",
        "Kokura": "17:28"
      },
      "days": "07ff00000000800000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089441.html"
    },
    {
      "type": "Nozomi",
      "number": 166,
      "direction": "east",
      "originStation": "Hiroshima",
      "destination": "Tokyo",
      "times": {
        "Hiroshima": "14:29",
        "Fukuyama": "14:53",
        "Okayama": "15:10",
        "Shin-Kobe": "15:42",
        "Shin-Osaka": "15:57",
        "Kyoto": "16:14",
        "Nagoya": "16:49",
        "Shin-Yokohama": "18:07",
        "Shinagawa": "18:18",
        "Tokyo": "18:24"
      },
      "arrivals": {
        "Fukuyama": "14:52",
        "Okayama": "15:09",
        "Shin-Kobe": "15:41",
        "Shin-Osaka": "15:55",
        "Kyoto": "16:12",
        "Nagoya": "16:48",
        "Shin-Yokohama": "18:06",
        "Shinagawa": "18:17"
      },
      "days": "07ff00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/032581.html"
    },
    {
      "type": "Nozomi",
      "number": 166,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "13:27",
        "Kokura": "13:43",
        "Hiroshima": "14:29",
        "Fukuyama": "14:53",
        "Okayama": "15:10",
        "Shin-Kobe": "15:42",
        "Shin-Osaka": "15:57",
        "Kyoto": "16:14",
        "Nagoya": "16:49",
        "Shin-Yokohama": "18:07",
        "Shinagawa": "18:18",
        "Tokyo": "18:24"
      },
      "arrivals": {
        "Kokura": "13:42",
        "Hiroshima": "14:28",
        "Fukuyama": "14:52",
        "Okayama": "15:09",
        "Shin-Kobe": "15:41",
        "Shin-Osaka": "15:55",
        "Kyoto": "16:12",
        "Nagoya": "16:48",
        "Shin-Yokohama": "18:06",
        "Shinagawa": "18:17"
      },
      "days": "000000000000800000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/029521.html"
    },
    {
      "type": "Nozomi",
      "number": 167,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "13:00",
        "Shinagawa": "13:07",
        "Shin-Yokohama": "13:18",
        "Nagoya": "14:41",
        "Kyoto": "15:16",
        "Shin-Osaka": "15:32",
        "Shin-Kobe": "15:45",
        "Okayama": "16:18",
        "Hiroshima": "16:56",
        "Tokuyama": "17:19",
        "Kokura": "17:47",
        "Hakata": "18:03"
      },
      "arrivals": {
        "Shinagawa": "13:06",
        "Shin-Yokohama": "13:17",
        "Nagoya": "14:39",
        "Kyoto": "15:15",
        "Shin-Osaka": "15:30",
        "Shin-Kobe": "15:44",
        "Okayama": "16:17",
        "Hiroshima": "16:55",
        "Tokuyama": "17:18",
        "Kokura": "17:46"
      },
      "days": "07ee00000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/050/054471.html"
    },
    {
      "type": "Nozomi",
      "number": 167,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hiroshima",
      "times": {
        "Tokyo": "13:00",
        "Shinagawa": "13:07",
        "Shin-Yokohama": "13:18",
        "Nagoya": "14:41",
        "Kyoto": "15:16",
        "Shin-Osaka": "15:32",
        "Shin-Kobe": "15:45",
        "Okayama": "16:18",
        "Hiroshima": "16:55"
      },
      "arrivals": {
        "Shinagawa": "13:06",
        "Shin-Yokohama": "13:17",
        "Nagoya": "14:39",
        "Kyoto": "15:15",
        "Shin-Osaka": "15:30",
        "Shin-Kobe": "15:44",
        "Okayama": "16:17"
      },
      "days": "000000002000000080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034191.html"
    },
    {
      "type": "Nozomi",
      "number": 171,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "13:39",
        "Shinagawa": "13:46",
        "Shin-Yokohama": "13:58",
        "Nagoya": "15:17",
        "Kyoto": "15:52",
        "Shin-Osaka": "16:08",
        "Shin-Kobe": "16:21",
        "Okayama": "16:54",
        "Fukuyama": "17:10",
        "Hiroshima": "17:34",
        "Kokura": "18:23",
        "Hakata": "18:39"
      },
      "arrivals": {
        "Shinagawa": "13:45",
        "Shin-Yokohama": "13:57",
        "Nagoya": "15:16",
        "Kyoto": "15:51",
        "Shin-Osaka": "16:06",
        "Shin-Kobe": "16:20",
        "Okayama": "16:53",
        "Fukuyama": "17:09",
        "Hiroshima": "17:33",
        "Kokura": "18:22"
      },
      "days": "064000100040000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089451.html"
    },
    {
      "type": "Nozomi",
      "number": 174,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Tokyo",
      "times": {
        "Hakata": "14:18",
        "Kokura": "14:35",
        "Hiroshima": "15:22",
        "Fukuyama": "15:46",
        "Okayama": "16:02",
        "Shin-Kobe": "16:37",
        "Shin-Osaka": "16:51",
        "Kyoto": "17:06",
        "Nagoya": "17:41",
        "Shin-Yokohama": "19:03",
        "Shinagawa": "19:14",
        "Tokyo": "19:21"
      },
      "arrivals": {
        "Kokura": "14:34",
        "Hiroshima": "15:21",
        "Fukuyama": "15:45",
        "Okayama": "16:01",
        "Shin-Kobe": "16:36",
        "Shin-Osaka": "16:49",
        "Kyoto": "17:04",
        "Nagoya": "17:40",
        "Shin-Yokohama": "19:02",
        "Shinagawa": "19:13"
      },
      "days": "000c00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114651.html"
    },
    {
      "type": "Nozomi",
      "number": 175,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "14:00",
        "Shinagawa": "14:07",
        "Shin-Yokohama": "14:18",
        "Nagoya": "15:41",
        "Kyoto": "16:16",
        "Shin-Osaka": "16:32",
        "Shin-Kobe": "16:45",
        "Okayama": "17:18",
        "Hiroshima": "17:56",
        "Tokuyama": "18:19",
        "Kokura": "18:47",
        "Hakata": "19:03"
      },
      "arrivals": {
        "Shinagawa": "14:06",
        "Shin-Yokohama": "14:17",
        "Nagoya": "15:39",
        "Kyoto": "16:15",
        "Shin-Osaka": "16:30",
        "Shin-Kobe": "16:44",
        "Okayama": "17:17",
        "Hiroshima": "17:55",
        "Tokuyama": "18:18",
        "Kokura": "18:46"
      },
      "days": "002e00002040110000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/045/047721.html"
    },
    {
      "type": "Nozomi",
      "number": 183,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Hakata",
      "times": {
        "Tokyo": "15:00",
        "Shinagawa": "15:07",
        "Shin-Yokohama": "15:18",
        "Nagoya": "16:41",
        "Kyoto": "17:16",
        "Shin-Osaka": "17:32",
        "Shin-Kobe": "17:45",
        "Okayama": "18:18",
        "Hiroshima": "18:56",
        "Tokuyama": "19:19",
        "Kokura": "19:47",
        "Hakata": "20:03"
      },
      "arrivals": {
        "Shinagawa": "15:06",
        "Shin-Yokohama": "15:17",
        "Nagoya": "16:39",
        "Kyoto": "17:15",
        "Shin-Osaka": "17:30",
        "Shin-Kobe": "17:44",
        "Okayama": "18:17",
        "Hiroshima": "18:55",
        "Tokuyama": "19:18",
        "Kokura": "19:46"
      },
      "days": "06ee00000040110014000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/110/114611.html"
    },
    {
      "type": "Nozomi",
      "number": 206,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Shinagawa",
      "times": {
        "Hakata": "19:18",
        "Kokura": "19:35",
        "Hiroshima": "20:21",
        "Okayama": "20:57",
        "Shin-Kobe": "21:30",
        "Shin-Osaka": "21:45",
        "Kyoto": "21:59",
        "Nagoya": "22:33",
        "Shin-Yokohama": "23:49",
        "Shinagawa": "23:59"
      },
      "arrivals": {
        "Kokura": "19:34",
        "Hiroshima": "20:20",
        "Okayama": "20:56",
        "Shin-Kobe": "21:29",
        "Shin-Osaka": "21:43",
        "Kyoto": "21:58",
        "Nagoya": "22:32",
        "Shin-Yokohama": "23:48"
      },
      "days": "000e00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177131.html"
    },
    {
      "type": "Nozomi",
      "number": 303,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:09",
        "Shinagawa": "06:16",
        "Shin-Yokohama": "06:27",
        "Nagoya": "07:46",
        "Kyoto": "08:23",
        "Shin-Osaka": "08:36"
      },
      "arrivals": {
        "Shinagawa": "06:15",
        "Shin-Yokohama": "06:26",
        "Nagoya": "07:45",
        "Kyoto": "08:21"
      },
      "days": "06c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021481.html"
    },
    {
      "type": "Nozomi",
      "number": 305,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:18",
        "Shinagawa": "06:25",
        "Shin-Yokohama": "06:36",
        "Nagoya": "07:58",
        "Kyoto": "08:32",
        "Shin-Osaka": "08:45"
      },
      "arrivals": {
        "Shinagawa": "06:24",
        "Shin-Yokohama": "06:35",
        "Nagoya": "07:56",
        "Kyoto": "08:31"
      },
      "days": "06c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021491.html"
    },
    {
      "type": "Nozomi",
      "number": 306,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "06:36",
        "Kyoto": "06:50",
        "Nagoya": "07:24",
        "Shin-Yokohama": "08:42",
        "Shinagawa": "08:54",
        "Tokyo": "09:00"
      },
      "arrivals": {
        "Kyoto": "06:49",
        "Nagoya": "07:23",
        "Shin-Yokohama": "08:41",
        "Shinagawa": "08:53"
      },
      "days": "000600000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021621.html"
    },
    {
      "type": "Nozomi",
      "number": 309,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:45",
        "Shinagawa": "06:52",
        "Shin-Yokohama": "07:03",
        "Nagoya": "08:21",
        "Kyoto": "08:56",
        "Shin-Osaka": "09:09"
      },
      "arrivals": {
        "Shinagawa": "06:51",
        "Shin-Yokohama": "07:02",
        "Nagoya": "08:20",
        "Kyoto": "08:54"
      },
      "days": "06c000000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021511.html"
    },
    {
      "type": "Nozomi",
      "number": 311,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:51",
        "Shinagawa": "06:58",
        "Shin-Yokohama": "07:09",
        "Nagoya": "08:29",
        "Kyoto": "09:05",
        "Shin-Osaka": "09:18"
      },
      "arrivals": {
        "Shinagawa": "06:57",
        "Shin-Yokohama": "07:08",
        "Nagoya": "08:28",
        "Kyoto": "09:03"
      },
      "days": "07c000000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021521.html"
    },
    {
      "type": "Nozomi",
      "number": 313,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "06:54",
        "Shinagawa": "07:01",
        "Shin-Yokohama": "07:12",
        "Nagoya": "08:35",
        "Kyoto": "09:11",
        "Shin-Osaka": "09:24"
      },
      "arrivals": {
        "Shinagawa": "07:00",
        "Shin-Yokohama": "07:11",
        "Nagoya": "08:34",
        "Kyoto": "09:09"
      },
      "days": "06c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021531.html"
    },
    {
      "type": "Nozomi",
      "number": 318,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:24",
        "Kyoto": "07:39",
        "Nagoya": "08:14",
        "Shin-Yokohama": "09:35",
        "Shinagawa": "09:47",
        "Tokyo": "09:54"
      },
      "arrivals": {
        "Kyoto": "07:38",
        "Nagoya": "08:13",
        "Shin-Yokohama": "09:34",
        "Shinagawa": "09:46"
      },
      "days": "000600000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021681.html"
    },
    {
      "type": "Nozomi",
      "number": 319,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:24",
        "Shinagawa": "07:31",
        "Shin-Yokohama": "07:43",
        "Nagoya": "09:05",
        "Kyoto": "09:41",
        "Shin-Osaka": "09:54"
      },
      "arrivals": {
        "Shinagawa": "07:30",
        "Shin-Yokohama": "07:42",
        "Nagoya": "09:04",
        "Kyoto": "09:39"
      },
      "days": "06e0100000800a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021561.html"
    },
    {
      "type": "Nozomi",
      "number": 320,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "07:33",
        "Kyoto": "07:48",
        "Nagoya": "08:23",
        "Shin-Yokohama": "09:46",
        "Shinagawa": "09:57",
        "Tokyo": "10:03"
      },
      "arrivals": {
        "Kyoto": "07:46",
        "Nagoya": "08:22",
        "Shin-Yokohama": "09:45",
        "Shinagawa": "09:56"
      },
      "days": "000e10804000000408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021691.html"
    },
    {
      "type": "Nozomi",
      "number": 321,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "07:33",
        "Shinagawa": "07:40",
        "Shin-Yokohama": "07:51",
        "Nagoya": "09:14",
        "Kyoto": "09:49",
        "Shin-Osaka": "10:03"
      },
      "arrivals": {
        "Shinagawa": "07:39",
        "Shin-Yokohama": "07:50",
        "Nagoya": "09:13",
        "Kyoto": "09:48"
      },
      "days": "06e000000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021571.html"
    },
    {
      "type": "Nozomi",
      "number": 324,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "08:00",
        "Kyoto": "08:16",
        "Nagoya": "08:51",
        "Shin-Yokohama": "10:09",
        "Shinagawa": "10:21",
        "Tokyo": "10:27"
      },
      "arrivals": {
        "Kyoto": "08:14",
        "Nagoya": "08:50",
        "Shin-Yokohama": "10:08",
        "Shinagawa": "10:20"
      },
      "days": "000e00200000081400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/020/021711.html"
    },
    {
      "type": "Nozomi",
      "number": 335,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "08:42",
        "Shinagawa": "08:49",
        "Shin-Yokohama": "09:01",
        "Nagoya": "10:19",
        "Kyoto": "10:54",
        "Shin-Osaka": "11:09"
      },
      "arrivals": {
        "Shinagawa": "08:48",
        "Shin-Yokohama": "09:00",
        "Nagoya": "10:17",
        "Kyoto": "10:53"
      },
      "days": "06e010000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027001.html"
    },
    {
      "type": "Nozomi",
      "number": 342,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "09:30",
        "Kyoto": "09:45",
        "Nagoya": "10:20",
        "Shin-Yokohama": "11:38",
        "Shinagawa": "11:50",
        "Tokyo": "11:57"
      },
      "arrivals": {
        "Kyoto": "09:43",
        "Nagoya": "10:19",
        "Shin-Yokohama": "11:37",
        "Shinagawa": "11:49"
      },
      "days": "07ee10000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027591.html"
    },
    {
      "type": "Nozomi",
      "number": 350,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:09",
        "Kyoto": "10:24",
        "Nagoya": "10:59",
        "Shin-Yokohama": "12:17",
        "Shinagawa": "12:29",
        "Tokyo": "12:36"
      },
      "arrivals": {
        "Kyoto": "10:22",
        "Nagoya": "10:58",
        "Shin-Yokohama": "12:16",
        "Shinagawa": "12:28"
      },
      "days": "006e10000001080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027552.html"
    },
    {
      "type": "Nozomi",
      "number": 351,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "09:51",
        "Shinagawa": "09:59",
        "Shin-Yokohama": "10:10",
        "Nagoya": "11:33",
        "Kyoto": "12:08",
        "Shin-Osaka": "12:21"
      },
      "arrivals": {
        "Shinagawa": "09:58",
        "Shin-Yokohama": "10:09",
        "Nagoya": "11:32",
        "Kyoto": "12:06"
      },
      "days": "07e0100000000a0408000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026901.html"
    },
    {
      "type": "Nozomi",
      "number": 354,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:24",
        "Kyoto": "10:39",
        "Nagoya": "11:14",
        "Shin-Yokohama": "12:35",
        "Shinagawa": "12:47",
        "Tokyo": "12:54"
      },
      "arrivals": {
        "Kyoto": "10:38",
        "Nagoya": "11:13",
        "Shin-Yokohama": "12:34",
        "Shinagawa": "12:46"
      },
      "days": "07ee00000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027521.html"
    },
    {
      "type": "Nozomi",
      "number": 356,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "10:33",
        "Kyoto": "10:48",
        "Nagoya": "11:23",
        "Shin-Yokohama": "12:46",
        "Shinagawa": "12:57",
        "Tokyo": "13:03"
      },
      "arrivals": {
        "Kyoto": "10:46",
        "Nagoya": "11:22",
        "Shin-Yokohama": "12:45",
        "Shinagawa": "12:56"
      },
      "days": "002f00000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027511.html"
    },
    {
      "type": "Nozomi",
      "number": 359,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:24",
        "Shinagawa": "10:31",
        "Shin-Yokohama": "10:43",
        "Nagoya": "12:05",
        "Kyoto": "12:41",
        "Shin-Osaka": "12:54"
      },
      "arrivals": {
        "Shinagawa": "10:30",
        "Shin-Yokohama": "10:42",
        "Nagoya": "12:04",
        "Kyoto": "12:39"
      },
      "days": "0ff810000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026861.html"
    },
    {
      "type": "Nozomi",
      "number": 363,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:42",
        "Shinagawa": "10:49",
        "Shin-Yokohama": "11:01",
        "Nagoya": "12:19",
        "Kyoto": "12:54",
        "Shin-Osaka": "13:09"
      },
      "arrivals": {
        "Shinagawa": "10:48",
        "Shin-Yokohama": "11:00",
        "Nagoya": "12:17",
        "Kyoto": "12:53"
      },
      "days": "07e010000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026841.html"
    },
    {
      "type": "Nozomi",
      "number": 364,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:00",
        "Kyoto": "11:16",
        "Nagoya": "11:51",
        "Shin-Yokohama": "13:09",
        "Shinagawa": "13:21",
        "Tokyo": "13:27"
      },
      "arrivals": {
        "Kyoto": "11:14",
        "Nagoya": "11:50",
        "Shin-Yokohama": "13:08",
        "Shinagawa": "13:20"
      },
      "days": "006e00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027461.html"
    },
    {
      "type": "Nozomi",
      "number": 366,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:09",
        "Kyoto": "11:24",
        "Nagoya": "11:59",
        "Shin-Yokohama": "13:17",
        "Shinagawa": "13:29",
        "Tokyo": "13:36"
      },
      "arrivals": {
        "Kyoto": "11:22",
        "Nagoya": "11:58",
        "Shin-Yokohama": "13:16",
        "Shinagawa": "13:28"
      },
      "days": "0fef10200000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027441.html"
    },
    {
      "type": "Nozomi",
      "number": 367,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "10:51",
        "Shinagawa": "10:59",
        "Shin-Yokohama": "11:10",
        "Nagoya": "12:33",
        "Kyoto": "13:08",
        "Shin-Osaka": "13:21"
      },
      "arrivals": {
        "Shinagawa": "10:58",
        "Shin-Yokohama": "11:09",
        "Nagoya": "12:32",
        "Kyoto": "13:06"
      },
      "days": "0fff1a6040850faed8000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026821.html"
    },
    {
      "type": "Nozomi",
      "number": 368,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "11:21",
        "Kyoto": "11:36",
        "Nagoya": "12:12",
        "Shin-Yokohama": "13:33",
        "Shinagawa": "13:44",
        "Tokyo": "13:51"
      },
      "arrivals": {
        "Kyoto": "11:35",
        "Nagoya": "12:10",
        "Shin-Yokohama": "13:32",
        "Shinagawa": "13:43"
      },
      "days": "15ff342040810b0e88000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027431.html"
    },
    {
      "type": "Nozomi",
      "number": 377,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:24",
        "Shinagawa": "11:31",
        "Shin-Yokohama": "11:43",
        "Nagoya": "13:05",
        "Kyoto": "13:41",
        "Shin-Osaka": "13:54"
      },
      "arrivals": {
        "Shinagawa": "11:30",
        "Shin-Yokohama": "11:42",
        "Nagoya": "13:04",
        "Kyoto": "13:39"
      },
      "days": "0ff0100000000a0400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026771.html"
    },
    {
      "type": "Nozomi",
      "number": 380,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:00",
        "Kyoto": "12:16",
        "Nagoya": "12:51",
        "Shin-Yokohama": "14:09",
        "Shinagawa": "14:21",
        "Tokyo": "14:27"
      },
      "arrivals": {
        "Kyoto": "12:14",
        "Nagoya": "12:50",
        "Shin-Yokohama": "14:08",
        "Shinagawa": "14:20"
      },
      "days": "03ee00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027361.html"
    },
    {
      "type": "Nozomi",
      "number": 381,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "11:42",
        "Shinagawa": "11:49",
        "Shin-Yokohama": "12:00",
        "Nagoya": "13:23",
        "Kyoto": "13:59",
        "Shin-Osaka": "14:12"
      },
      "arrivals": {
        "Shinagawa": "11:48",
        "Shin-Yokohama": "11:59",
        "Nagoya": "13:22",
        "Kyoto": "13:57"
      },
      "days": "001000000000080400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026751.html"
    },
    {
      "type": "Nozomi",
      "number": 382,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:09",
        "Kyoto": "12:24",
        "Nagoya": "12:59",
        "Shin-Yokohama": "14:17",
        "Shinagawa": "14:29",
        "Tokyo": "14:36"
      },
      "arrivals": {
        "Kyoto": "12:22",
        "Nagoya": "12:58",
        "Shin-Yokohama": "14:16",
        "Shinagawa": "14:28"
      },
      "days": "0fff04040000030c80000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027351.html"
    },
    {
      "type": "Nozomi",
      "number": 384,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:21",
        "Kyoto": "12:36",
        "Nagoya": "13:12",
        "Shin-Yokohama": "14:33",
        "Shinagawa": "14:44",
        "Tokyo": "14:51"
      },
      "arrivals": {
        "Kyoto": "12:35",
        "Nagoya": "13:10",
        "Shin-Yokohama": "14:32",
        "Shinagawa": "14:43"
      },
      "days": "97ff044081031186d0000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027341.html"
    },
    {
      "type": "Nozomi",
      "number": 387,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:09",
        "Shinagawa": "12:17",
        "Shin-Yokohama": "12:29",
        "Nagoya": "13:47",
        "Kyoto": "14:22",
        "Shin-Osaka": "14:36"
      },
      "arrivals": {
        "Shinagawa": "12:16",
        "Shin-Yokohama": "12:28",
        "Nagoya": "13:45",
        "Kyoto": "14:21"
      },
      "days": "17ec00000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026691.html"
    },
    {
      "type": "Nozomi",
      "number": 388,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "12:33",
        "Kyoto": "12:48",
        "Nagoya": "13:23",
        "Shin-Yokohama": "14:46",
        "Shinagawa": "14:57",
        "Tokyo": "15:03"
      },
      "arrivals": {
        "Kyoto": "12:46",
        "Nagoya": "13:22",
        "Shin-Yokohama": "14:45",
        "Shinagawa": "14:56"
      },
      "days": "000000000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027321.html"
    },
    {
      "type": "Nozomi",
      "number": 391,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:21",
        "Shinagawa": "12:28",
        "Shin-Yokohama": "12:39",
        "Nagoya": "13:58",
        "Kyoto": "14:33",
        "Shin-Osaka": "14:48"
      },
      "arrivals": {
        "Shinagawa": "12:27",
        "Shin-Yokohama": "12:38",
        "Nagoya": "13:56",
        "Kyoto": "14:32"
      },
      "days": "000600000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026661.html"
    },
    {
      "type": "Nozomi",
      "number": 395,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:39",
        "Shinagawa": "12:46",
        "Shin-Yokohama": "12:58",
        "Nagoya": "14:17",
        "Kyoto": "14:52",
        "Shin-Osaka": "15:06"
      },
      "arrivals": {
        "Shinagawa": "12:45",
        "Shin-Yokohama": "12:57",
        "Nagoya": "14:16",
        "Kyoto": "14:51"
      },
      "days": "001000000000000400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026641.html"
    },
    {
      "type": "Nozomi",
      "number": 396,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:00",
        "Kyoto": "13:16",
        "Nagoya": "13:51",
        "Shin-Yokohama": "15:09",
        "Shinagawa": "15:21",
        "Tokyo": "15:27"
      },
      "arrivals": {
        "Kyoto": "13:14",
        "Nagoya": "13:50",
        "Shin-Yokohama": "15:08",
        "Shinagawa": "15:20"
      },
      "days": "016f04008000018080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027281.html"
    },
    {
      "type": "Nozomi",
      "number": 401,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "12:54",
        "Shinagawa": "13:01",
        "Shin-Yokohama": "13:13",
        "Nagoya": "14:35",
        "Kyoto": "15:11",
        "Shin-Osaka": "15:24"
      },
      "arrivals": {
        "Shinagawa": "13:00",
        "Shin-Yokohama": "13:12",
        "Nagoya": "14:33",
        "Kyoto": "15:09"
      },
      "days": "07e000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026531.html"
    },
    {
      "type": "Nozomi",
      "number": 404,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "13:33",
        "Kyoto": "13:48",
        "Nagoya": "14:23",
        "Shin-Yokohama": "15:46",
        "Shinagawa": "15:57",
        "Tokyo": "16:03"
      },
      "arrivals": {
        "Kyoto": "13:46",
        "Nagoya": "14:22",
        "Shin-Yokohama": "15:45",
        "Shinagawa": "15:56"
      },
      "days": "000004000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/027241.html"
    },
    {
      "type": "Nozomi",
      "number": 405,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:18",
        "Shinagawa": "13:25",
        "Shin-Yokohama": "13:37",
        "Nagoya": "14:55",
        "Kyoto": "15:31",
        "Shin-Osaka": "15:45"
      },
      "arrivals": {
        "Shinagawa": "13:24",
        "Shin-Yokohama": "13:36",
        "Nagoya": "14:54",
        "Kyoto": "15:29"
      },
      "days": "0ffc00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026512.html"
    },
    {
      "type": "Nozomi",
      "number": 409,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:24",
        "Shinagawa": "13:31",
        "Shin-Yokohama": "13:43",
        "Nagoya": "15:05",
        "Kyoto": "15:41",
        "Shin-Osaka": "15:54"
      },
      "arrivals": {
        "Shinagawa": "13:30",
        "Shin-Yokohama": "13:42",
        "Nagoya": "15:04",
        "Kyoto": "15:39"
      },
      "days": "07e400000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026491.html"
    },
    {
      "type": "Nozomi",
      "number": 411,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:39",
        "Shinagawa": "13:46",
        "Shin-Yokohama": "13:58",
        "Nagoya": "15:17",
        "Kyoto": "15:52",
        "Shin-Osaka": "16:06"
      },
      "arrivals": {
        "Shinagawa": "13:45",
        "Shin-Yokohama": "13:57",
        "Nagoya": "15:16",
        "Kyoto": "15:51"
      },
      "days": "01a000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/025/026481.html"
    },
    {
      "type": "Nozomi",
      "number": 415,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "13:51",
        "Shinagawa": "13:59",
        "Shin-Yokohama": "14:10",
        "Nagoya": "15:32",
        "Kyoto": "16:07",
        "Shin-Osaka": "16:21"
      },
      "arrivals": {
        "Shinagawa": "13:58",
        "Shin-Yokohama": "14:09",
        "Nagoya": "15:31",
        "Kyoto": "16:06"
      },
      "days": "0ffe00000000010400000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/031621.html"
    },
    {
      "type": "Nozomi",
      "number": 416,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:21",
        "Kyoto": "14:36",
        "Nagoya": "15:12",
        "Shin-Yokohama": "16:33",
        "Shinagawa": "16:44",
        "Tokyo": "16:51"
      },
      "arrivals": {
        "Kyoto": "14:35",
        "Nagoya": "15:10",
        "Shin-Yokohama": "16:32",
        "Shinagawa": "16:43"
      },
      "days": "88ffb450a1429f9a94000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034372.html"
    },
    {
      "type": "Nozomi",
      "number": 424,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "14:42",
        "Kyoto": "14:57",
        "Nagoya": "15:32",
        "Shin-Yokohama": "16:55",
        "Shinagawa": "17:06",
        "Tokyo": "17:12"
      },
      "arrivals": {
        "Kyoto": "14:55",
        "Nagoya": "15:30",
        "Shin-Yokohama": "16:54",
        "Shinagawa": "17:05"
      },
      "days": "044e00000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034331.html"
    },
    {
      "type": "Nozomi",
      "number": 430,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:09",
        "Kyoto": "15:24",
        "Nagoya": "16:00",
        "Shin-Yokohama": "17:17",
        "Shinagawa": "17:29",
        "Tokyo": "17:36"
      },
      "arrivals": {
        "Kyoto": "15:23",
        "Nagoya": "15:58",
        "Shin-Yokohama": "17:16",
        "Shinagawa": "17:28"
      },
      "days": "005f04102042910a84000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/030/034301.html"
    },
    {
      "type": "Nozomi",
      "number": 432,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:21",
        "Kyoto": "15:36",
        "Nagoya": "16:12",
        "Shin-Yokohama": "17:33",
        "Shinagawa": "17:44",
        "Tokyo": "17:51"
      },
      "arrivals": {
        "Kyoto": "15:35",
        "Nagoya": "16:10",
        "Shin-Yokohama": "17:32",
        "Shinagawa": "17:43"
      },
      "days": "030e04000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/040/044811.html"
    },
    {
      "type": "Nozomi",
      "number": 433,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "14:54",
        "Shinagawa": "15:01",
        "Shin-Yokohama": "15:13",
        "Nagoya": "16:35",
        "Kyoto": "17:11",
        "Shin-Osaka": "17:24"
      },
      "arrivals": {
        "Shinagawa": "15:00",
        "Shin-Yokohama": "15:12",
        "Nagoya": "16:33",
        "Kyoto": "17:09"
      },
      "days": "07e000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062731.html"
    },
    {
      "type": "Nozomi",
      "number": 436,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:33",
        "Kyoto": "15:48",
        "Nagoya": "16:22",
        "Shin-Yokohama": "17:41",
        "Shinagawa": "17:53",
        "Tokyo": "18:00"
      },
      "arrivals": {
        "Kyoto": "15:46",
        "Nagoya": "16:21",
        "Shin-Yokohama": "17:40",
        "Shinagawa": "17:52"
      },
      "days": "000104000040800804000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063021.html"
    },
    {
      "type": "Nozomi",
      "number": 438,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "15:36",
        "Kyoto": "15:52",
        "Nagoya": "16:27",
        "Shin-Yokohama": "17:45",
        "Shinagawa": "17:56",
        "Tokyo": "18:03"
      },
      "arrivals": {
        "Kyoto": "15:50",
        "Nagoya": "16:26",
        "Shin-Yokohama": "17:44",
        "Shinagawa": "17:55"
      },
      "days": "000e00000000010080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063031.html"
    },
    {
      "type": "Nozomi",
      "number": 443,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:42",
        "Shinagawa": "15:49",
        "Shin-Yokohama": "16:00",
        "Nagoya": "17:23",
        "Kyoto": "17:59",
        "Shin-Osaka": "18:12"
      },
      "arrivals": {
        "Shinagawa": "15:48",
        "Shin-Yokohama": "15:59",
        "Nagoya": "17:22",
        "Kyoto": "17:57"
      },
      "days": "02e000008000010284000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062681.html"
    },
    {
      "type": "Nozomi",
      "number": 445,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "15:51",
        "Shinagawa": "15:59",
        "Shin-Yokohama": "16:10",
        "Nagoya": "17:32",
        "Kyoto": "18:07",
        "Shin-Osaka": "18:21"
      },
      "arrivals": {
        "Shinagawa": "15:58",
        "Shin-Yokohama": "16:09",
        "Nagoya": "17:31",
        "Kyoto": "18:06"
      },
      "days": "0fee0400a042910284000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062671.html"
    },
    {
      "type": "Nozomi",
      "number": 448,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:24",
        "Kyoto": "16:39",
        "Nagoya": "17:14",
        "Shin-Yokohama": "18:35",
        "Shinagawa": "18:47",
        "Tokyo": "18:54"
      },
      "arrivals": {
        "Kyoto": "16:37",
        "Nagoya": "17:12",
        "Shin-Yokohama": "18:34",
        "Shinagawa": "18:46"
      },
      "days": "00ee04008202011080000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063081.html"
    },
    {
      "type": "Nozomi",
      "number": 454,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "16:42",
        "Kyoto": "16:57",
        "Nagoya": "17:32",
        "Shin-Yokohama": "18:55",
        "Shinagawa": "19:06",
        "Tokyo": "19:12"
      },
      "arrivals": {
        "Kyoto": "16:55",
        "Nagoya": "17:30",
        "Shin-Yokohama": "18:54",
        "Shinagawa": "19:05"
      },
      "days": "000e00000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063111.html"
    },
    {
      "type": "Nozomi",
      "number": 461,
      "direction": "west",
      "originStation": "Tokyo",
      "destination": "Shin-Osaka",
      "times": {
        "Tokyo": "16:54",
        "Shinagawa": "17:01",
        "Shin-Yokohama": "17:13",
        "Nagoya": "18:35",
        "Kyoto": "19:11",
        "Shin-Osaka": "19:24"
      },
      "arrivals": {
        "Shinagawa": "17:00",
        "Shin-Yokohama": "17:12",
        "Nagoya": "18:33",
        "Kyoto": "19:09"
      },
      "days": "04c000000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/062591.html"
    },
    {
      "type": "Nozomi",
      "number": 464,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:24",
        "Kyoto": "17:39",
        "Nagoya": "18:14",
        "Shin-Yokohama": "19:35",
        "Shinagawa": "19:47",
        "Tokyo": "19:54"
      },
      "arrivals": {
        "Kyoto": "17:37",
        "Nagoya": "18:12",
        "Shin-Yokohama": "19:34",
        "Shinagawa": "19:46"
      },
      "days": "008e00000000010884000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063161.html"
    },
    {
      "type": "Nozomi",
      "number": 466,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:33",
        "Kyoto": "17:48",
        "Nagoya": "18:22",
        "Shin-Yokohama": "19:41",
        "Shinagawa": "19:53",
        "Tokyo": "20:00"
      },
      "arrivals": {
        "Kyoto": "17:46",
        "Nagoya": "18:21",
        "Shin-Yokohama": "19:40",
        "Shinagawa": "19:52"
      },
      "days": "000020000002000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063171.html"
    },
    {
      "type": "Nozomi",
      "number": 468,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "17:36",
        "Kyoto": "17:52",
        "Nagoya": "18:27",
        "Shin-Yokohama": "19:45",
        "Shinagawa": "19:56",
        "Tokyo": "20:03"
      },
      "arrivals": {
        "Kyoto": "17:50",
        "Nagoya": "18:26",
        "Shin-Yokohama": "19:44",
        "Shinagawa": "19:55"
      },
      "days": "000000000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/060/063181.html"
    },
    {
      "type": "Nozomi",
      "number": 480,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "18:33",
        "Kyoto": "18:48",
        "Nagoya": "19:23",
        "Shin-Yokohama": "20:42",
        "Shinagawa": "20:53",
        "Tokyo": "21:00"
      },
      "arrivals": {
        "Kyoto": "18:46",
        "Nagoya": "19:21",
        "Shin-Yokohama": "20:41",
        "Shinagawa": "20:52"
      },
      "days": "000000008002100010000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/085/089691.html"
    },
    {
      "type": "Nozomi",
      "number": 494,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "19:42",
        "Kyoto": "19:57",
        "Nagoya": "20:33",
        "Shin-Yokohama": "21:51",
        "Shinagawa": "22:03",
        "Tokyo": "22:09"
      },
      "arrivals": {
        "Kyoto": "19:55",
        "Nagoya": "20:31",
        "Shin-Yokohama": "21:50",
        "Shinagawa": "22:02"
      },
      "days": "000e00000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177161.html"
    },
    {
      "type": "Nozomi",
      "number": 502,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Tokyo",
      "times": {
        "Shin-Osaka": "20:24",
        "Kyoto": "20:39",
        "Nagoya": "21:14",
        "Shin-Yokohama": "22:33",
        "Shinagawa": "22:44",
        "Tokyo": "22:51"
      },
      "arrivals": {
        "Kyoto": "20:37",
        "Nagoya": "21:13",
        "Shin-Yokohama": "22:32",
        "Shinagawa": "22:43"
      },
      "days": "020e00000000010000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177251.html"
    },
    {
      "type": "Nozomi",
      "number": 550,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Shinagawa",
      "times": {
        "Shin-Osaka": "17:36",
        "Kyoto": "17:52",
        "Nagoya": "18:27",
        "Shin-Yokohama": "19:45",
        "Shinagawa": "19:55"
      },
      "arrivals": {
        "Kyoto": "17:50",
        "Nagoya": "18:26",
        "Shin-Yokohama": "19:44"
      },
      "days": "000e00000000000000000",
      "sourceUrl": "https://timetables.jreast.co.jp/en/2701/train/175/177151.html"
    },
    {
      "type": "Hikari",
      "number": 731,
      "direction": "west",
      "originStation": "Nagoya",
      "destination": "Hakata",
      "times": {
        "Nagoya": "06:36",
        "Gifu-Hashima": "06:47",
        "Maibara": "07:00",
        "Kyoto": "07:20",
        "Shin-Osaka": "07:34",
        "Shin-Kobe": "07:47",
        "Himeji": "08:03",
        "Okayama": "08:24",
        "Fukuyama": "08:40",
        "Hiroshima": "09:05",
        "Shin-Shimonoseki": "09:46",
        "Kokura": "09:54",
        "Hakata": "10:11"
      },
      "arrivals": {
        "Gifu-Hashima": "06:46",
        "Maibara": "06:59",
        "Kyoto": "07:19",
        "Shin-Osaka": "07:32",
        "Shin-Kobe": "07:46",
        "Himeji": "08:03",
        "Okayama": "08:23",
        "Fukuyama": "08:40",
        "Hiroshima": "09:04",
        "Shin-Shimonoseki": "09:45",
        "Kokura": "09:53"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313492?date=20261227"
    },
    {
      "type": "Kodama",
      "number": 860,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Mishima",
      "times": {
        "Shin-Osaka": "19:51",
        "Kyoto": "20:11",
        "Maibara": "20:33",
        "Gifu-Hashima": "20:51",
        "Nagoya": "21:03",
        "Mikawa-Anjo": "21:18",
        "Toyohashi": "21:34",
        "Hamamatsu": "21:50",
        "Kakegawa": "22:04",
        "Shizuoka": "22:19",
        "Shin-Fuji": "22:31",
        "Mishima": "22:39"
      },
      "arrivals": {
        "Kyoto": "20:05",
        "Maibara": "20:30",
        "Gifu-Hashima": "20:45",
        "Nagoya": "21:01",
        "Mikawa-Anjo": "21:13",
        "Toyohashi": "21:30",
        "Hamamatsu": "21:46",
        "Kakegawa": "22:00",
        "Shizuoka": "22:17",
        "Shin-Fuji": "22:30"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314972?date=20270103"
    },
    {
      "type": "Kodama",
      "number": 861,
      "direction": "west",
      "originStation": "Nagoya",
      "destination": "Shin-Osaka",
      "times": {
        "Nagoya": "06:51",
        "Gifu-Hashima": "07:04",
        "Maibara": "07:18",
        "Kyoto": "07:38",
        "Shin-Osaka": "07:51"
      },
      "arrivals": {
        "Gifu-Hashima": "07:03",
        "Maibara": "07:17",
        "Kyoto": "07:37"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314211?date=20261229"
    },
    {
      "type": "Kodama",
      "number": 862,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Mishima",
      "times": {
        "Shin-Osaka": "20:42",
        "Kyoto": "20:56",
        "Maibara": "21:19",
        "Gifu-Hashima": "21:33",
        "Nagoya": "21:44",
        "Mikawa-Anjo": "21:59",
        "Toyohashi": "22:17",
        "Hamamatsu": "22:32",
        "Kakegawa": "22:44",
        "Shizuoka": "23:00",
        "Shin-Fuji": "23:12",
        "Mishima": "23:22"
      },
      "arrivals": {
        "Kyoto": "20:55",
        "Maibara": "21:15",
        "Gifu-Hashima": "21:32",
        "Nagoya": "21:42",
        "Mikawa-Anjo": "21:54",
        "Toyohashi": "22:12",
        "Hamamatsu": "22:29",
        "Kakegawa": "22:42",
        "Shizuoka": "22:57",
        "Shin-Fuji": "23:11"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314981?date=20261221"
    },
    {
      "type": "Kodama",
      "number": 863,
      "direction": "west",
      "originStation": "Shizuoka",
      "destination": "Shin-Osaka",
      "times": {
        "Shizuoka": "06:02",
        "Kakegawa": "06:17",
        "Hamamatsu": "06:28",
        "Toyohashi": "06:40",
        "Mikawa-Anjo": "06:53",
        "Nagoya": "07:11",
        "Gifu-Hashima": "07:21",
        "Maibara": "07:37",
        "Kyoto": "07:56",
        "Shin-Osaka": "08:09"
      },
      "arrivals": {
        "Kakegawa": "06:16",
        "Hamamatsu": "06:27",
        "Toyohashi": "06:39",
        "Mikawa-Anjo": "06:52",
        "Nagoya": "07:04",
        "Gifu-Hashima": "07:20",
        "Maibara": "07:34",
        "Kyoto": "07:55"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314201?date=20261226"
    },
    {
      "type": "Kodama",
      "number": 864,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Shizuoka",
      "times": {
        "Shin-Osaka": "21:03",
        "Kyoto": "21:17",
        "Maibara": "21:43",
        "Gifu-Hashima": "21:58",
        "Nagoya": "22:21",
        "Mikawa-Anjo": "22:32",
        "Toyohashi": "22:45",
        "Hamamatsu": "22:59",
        "Kakegawa": "23:10",
        "Shizuoka": "23:23"
      },
      "arrivals": {
        "Kyoto": "21:16",
        "Maibara": "21:36",
        "Gifu-Hashima": "21:55",
        "Nagoya": "22:09",
        "Mikawa-Anjo": "22:31",
        "Toyohashi": "22:44",
        "Hamamatsu": "22:56",
        "Kakegawa": "23:09"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/315011?date=20261229"
    },
    {
      "type": "Kodama",
      "number": 865,
      "direction": "west",
      "originStation": "Mishima",
      "destination": "Shin-Osaka",
      "times": {
        "Mishima": "06:14",
        "Shin-Fuji": "06:24",
        "Shizuoka": "06:38",
        "Kakegawa": "06:57",
        "Hamamatsu": "07:09",
        "Toyohashi": "07:23",
        "Mikawa-Anjo": "07:37",
        "Nagoya": "07:53",
        "Gifu-Hashima": "08:09",
        "Maibara": "08:22",
        "Kyoto": "08:43",
        "Shin-Osaka": "08:57"
      },
      "arrivals": {
        "Shin-Fuji": "06:23",
        "Shizuoka": "06:35",
        "Kakegawa": "06:51",
        "Hamamatsu": "07:07",
        "Toyohashi": "07:20",
        "Mikawa-Anjo": "07:35",
        "Nagoya": "07:47",
        "Gifu-Hashima": "08:03",
        "Maibara": "08:21",
        "Kyoto": "08:41"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314181?date=20261229"
    },
    {
      "type": "Kodama",
      "number": 866,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Nagoya",
      "times": {
        "Shin-Osaka": "21:36",
        "Kyoto": "21:51",
        "Maibara": "22:10",
        "Gifu-Hashima": "22:25",
        "Nagoya": "22:35"
      },
      "arrivals": {
        "Kyoto": "21:50",
        "Maibara": "22:09",
        "Gifu-Hashima": "22:23"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/315021?date=20261221"
    },
    {
      "type": "Kodama",
      "number": 867,
      "direction": "west",
      "originStation": "Mishima",
      "destination": "Shin-Osaka",
      "times": {
        "Mishima": "06:51",
        "Shin-Fuji": "07:02",
        "Shizuoka": "07:18",
        "Kakegawa": "07:33",
        "Hamamatsu": "07:45",
        "Toyohashi": "08:02",
        "Mikawa-Anjo": "08:19",
        "Nagoya": "08:41",
        "Gifu-Hashima": "08:58",
        "Maibara": "09:16",
        "Kyoto": "09:36",
        "Shin-Osaka": "09:51"
      },
      "arrivals": {
        "Shin-Fuji": "07:00",
        "Shizuoka": "07:13",
        "Kakegawa": "07:31",
        "Hamamatsu": "07:43",
        "Toyohashi": "07:57",
        "Mikawa-Anjo": "08:15",
        "Nagoya": "08:32",
        "Gifu-Hashima": "08:53",
        "Maibara": "09:10",
        "Kyoto": "09:34"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/314191?date=20261228"
    },
    {
      "type": "Kodama",
      "number": 868,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Nagoya",
      "times": {
        "Shin-Osaka": "22:06",
        "Kyoto": "22:22",
        "Maibara": "22:42",
        "Gifu-Hashima": "22:56",
        "Nagoya": "23:05"
      },
      "arrivals": {
        "Kyoto": "22:21",
        "Maibara": "22:41",
        "Gifu-Hashima": "22:55"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/315031?date=20261229"
    },
    {
      "type": "Nozomi",
      "number": 101,
      "direction": "west",
      "originStation": "Nagoya",
      "destination": "Hakata",
      "times": {
        "Nagoya": "06:20",
        "Kyoto": "06:55",
        "Shin-Osaka": "07:11",
        "Shin-Kobe": "07:24",
        "Okayama": "07:56",
        "Fukuyama": "08:13",
        "Hiroshima": "08:37",
        "Kokura": "09:24",
        "Hakata": "09:39"
      },
      "arrivals": {
        "Kyoto": "06:54",
        "Shin-Osaka": "07:09",
        "Shin-Kobe": "07:23",
        "Okayama": "07:55",
        "Fukuyama": "08:12",
        "Hiroshima": "08:36",
        "Kokura": "09:23"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313501?date=20261229"
    },
    {
      "type": "Nozomi",
      "number": 103,
      "direction": "west",
      "originStation": "Nagoya",
      "destination": "Hakata",
      "times": {
        "Nagoya": "07:06",
        "Kyoto": "07:41",
        "Shin-Osaka": "07:56",
        "Shin-Kobe": "08:09",
        "Okayama": "08:42",
        "Hiroshima": "09:18",
        "Shin-Yamaguchi": "09:50",
        "Kokura": "10:09",
        "Hakata": "10:24"
      },
      "arrivals": {
        "Kyoto": "07:40",
        "Shin-Osaka": "07:54",
        "Shin-Kobe": "08:08",
        "Okayama": "08:41",
        "Hiroshima": "09:17",
        "Shin-Yamaguchi": "09:49",
        "Kokura": "10:08"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313471?date=20261221"
    },
    {
      "type": "Nozomi",
      "number": 106,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Nagoya",
      "times": {
        "Hakata": "19:30",
        "Kokura": "19:46",
        "Shin-Yamaguchi": "20:05",
        "Hiroshima": "20:37",
        "Okayama": "21:13",
        "Shin-Kobe": "21:46",
        "Shin-Osaka": "22:00",
        "Kyoto": "22:15",
        "Nagoya": "22:49"
      },
      "arrivals": {
        "Kokura": "19:45",
        "Shin-Yamaguchi": "20:04",
        "Hiroshima": "20:36",
        "Okayama": "21:12",
        "Shin-Kobe": "21:45",
        "Shin-Osaka": "21:58",
        "Kyoto": "22:14"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313531?date=20261221"
    },
    {
      "type": "Nozomi",
      "number": 108,
      "direction": "east",
      "originStation": "Hakata",
      "destination": "Nagoya",
      "times": {
        "Hakata": "20:01",
        "Kokura": "20:17",
        "Hiroshima": "21:03",
        "Fukuyama": "21:27",
        "Okayama": "21:44",
        "Shin-Kobe": "22:16",
        "Shin-Osaka": "22:30",
        "Kyoto": "22:46",
        "Nagoya": "23:20"
      },
      "arrivals": {
        "Kokura": "20:16",
        "Hiroshima": "21:02",
        "Fukuyama": "21:26",
        "Okayama": "21:43",
        "Shin-Kobe": "22:15",
        "Shin-Osaka": "22:28",
        "Kyoto": "22:45"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313541?date=20261228"
    },
    {
      "type": "Hikari",
      "number": 735,
      "direction": "west",
      "originStation": "Nagoya",
      "destination": "Hiroshima",
      "times": {
        "Nagoya": "07:37",
        "Gifu-Hashima": "07:50",
        "Maibara": "08:09",
        "Kyoto": "08:29",
        "Shin-Osaka": "08:44",
        "Shin-Kobe": "08:58",
        "Himeji": "09:18",
        "Aioi": "09:36",
        "Okayama": "09:54",
        "Fukuyama": "10:10",
        "Hiroshima": "10:33"
      },
      "arrivals": {
        "Gifu-Hashima": "07:47",
        "Maibara": "08:02",
        "Kyoto": "08:27",
        "Shin-Osaka": "08:42",
        "Shin-Kobe": "08:57",
        "Himeji": "09:14",
        "Aioi": "09:26",
        "Okayama": "09:53",
        "Fukuyama": "10:09"
      },
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/313481?date=20261230"
    },
    {
      "type": "Nozomi",
      "number": 290,
      "direction": "east",
      "originStation": "Shin-Osaka",
      "destination": "Shin-Yokohama",
      "times": {
        "Shin-Osaka": "21:54",
        "Kyoto": "22:09",
        "Nagoya": "22:44",
        "Shin-Yokohama": "23:59"
      },
      "arrivals": {
        "Kyoto": "22:07",
        "Nagoya": "22:42"
      },
      "days": "000400000000000000000",
      "sourceUrl": "https://timetable.jr-odekake.net/train-timetable/386241?date=20270103"
    }
  ]
};
