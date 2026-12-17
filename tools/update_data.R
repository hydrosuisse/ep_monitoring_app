# Daten aktualisieren: Excel-Blatt "main_table" -> site/data.csv
# Aufruf im Repo-Ordner:  Rscript tools/update_data.R "pfad/zu/Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx"
args <- commandArgs(trailingOnly = TRUE)
xlsx <- if (length(args)) args[1] else "Data_Wasserkraft_Zielerreichung_EP_2050+.xlsx"
d <- readxl::read_excel(xlsx, sheet = "main_table")[, 1:3]
names(d) <- c("Jahr", "Indicatori", "Values")
d <- d[!is.na(d$Indicatori) & !is.na(d$Values), ]
write.csv(d, "site/data.csv", row.names = FALSE)
cat(nrow(d), "Zeilen nach site/data.csv geschrieben\n")
