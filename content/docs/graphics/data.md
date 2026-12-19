---
title: Data feeds
weight: 5
description: Read values into graphics from CSV, JSON, XLSX and ODS files that are watched as they change.
---

A feed is a file that graphics read values from: a CSV, JSON, XLSX or ODS file. The file is watched. When it changes, every graphic reading it changes too, on air included. Feeds are set up in the Data tab (Cmd-3).

## Add a feed

{{% steps %}}

### Add the file

In the Data tab, choose Add Feed and pick one or more files. Each feed is named after its file.

### Name it

Change the name if you like. The name is what placeholders call the feed, as in `{Scores:B2}`. It cannot contain `:`, `{` or `}`, and it is matched exactly, capitals included.

### Pick a sheet

For a spreadsheet, pick the sheet. Unless one is picked, the first sheet is read.

{{% /steps %}}

The Data tab shows each table with its column letters and row numbers, as references write them. It shows the first 12 columns and 40 rows. The bin removes a feed.

## File kinds

The kind comes from the file's extension, in any case.

| Extension | Read as |
|---|---|
| `.csv` | a table. The file must be UTF-8. Quoted fields are unquoted and a byte order mark is skipped. |
| `.xlsx`, `.xlsm`, `.xlsb`, `.xls`, `.ods` | a table: one sheet of a spreadsheet |
| `.json` | a JSON document |

Spreadsheet cells read as text:

| Cell | Reads as |
|---|---|
| Number | up to 15 significant digits, without a trailing `.0`: `3`, `2.5` |
| Boolean | `TRUE` or `FALSE` |
| Date | `2025-03-01`, `2025-03-01T18:30:00`, or `18:30:00` for a time alone |
| Duration | `1:30:00` |
| ODS dates and durations | as the file writes them (ISO 8601) |
| Error | as shown, such as `#DIV/0!` |
| Formula | its last calculated value |

## References to one value

A placeholder `{Feed:ref}` works in text, in ticker items and in item fields alike.

| Reference | Reads |
|---|---|
| `{Scores:B2}` | cell B2 of a table (CSV or spreadsheet) |
| `{Scores:Score:3}` | row 3 of the column headed Score |
| `{Match:/home/score}` | the value at a JSON pointer |

### Tables

- Rows count from 1 and columns are letters: A to Z, then AA and so on, in any case. A `$` is ignored, so `$B$2` is `B2`.
- Row 1 is an ordinary row. It is only special for finding a column by its heading.
- `Score:3` is the same row `B3` would be. `Score:1` is the heading itself.
- Headings are matched exactly, capitals included, ignoring spaces around them. If no heading matches, the part before the colon is read as column letters, so `B:3` is `B3`.
- A cell past the end of the data is empty.
- An unknown heading, a row 0 or anything else that is not a reference gives nothing, so the placeholder shows as written.

### JSON

A reference is a JSON pointer (RFC 6901), such as `/home/score`. In a pointer, `~1` is `/` and `~0` is `~`. The empty reference is the whole document.

| Value | Reads as |
|---|---|
| String | as it is |
| Number | as JSON writes it |
| Boolean | `true` or `false` |
| `null` | empty |
| Object or array | compact JSON |

## Tickers from a feed

A ticker can take its items from a feed instead of typed lines. Set the ticker's Items to From a feed, then pick the feed and the column.

| Ticker source | Gives |
|---|---|
| `Headlines:A` | every cell of column A, from row 1 |
| `Headlines:Title` | the column headed Title, from row 2 |
| `News:/items` | each element of a JSON array |
| `News:/items/*/title` | each item's title in a JSON array |

- A heading match wins over column letters, so a column headed `ID` is found by name.
- Trailing empty cells are dropped. Empty cells between values are kept.
- A JSON pointer to anything other than an array gives that one value.
- A `*` in a pointer fans out over an array's elements and skips items that lack the value. A key that is itself named `*` cannot be addressed this way.

## How changes are picked up

Files are watched, and a file is read again only when it has changed. A file being written is not read until it is whole. Until then the last good contents stay.

A file that cannot be read (missing, empty, half written or invalid) keeps the feed's last good contents. The Data tab and the status bar say why until it reads cleanly again. An empty file counts as half written, because editors often empty a file before writing it again.

## Where feed files are looked for

A feed's path is kept in the project. A relative path is taken from the project file's folder, so a project and its data can travel together. See [Project files]({{< relref "/docs/graphics/project-files" >}}).

## Limitations

Feeds are files. URLs are not read yet.

Two feeds cannot share a name: only the first is read, and the Data tab says so.
