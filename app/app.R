# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad Mantelerlass (DE / FR)
# Run locally: shiny::runApp("app")   ·   Browser-only build: shinylive::export("app", "site")

library(shiny)
library(bslib)
library(plotly)

source("i18n.R", encoding = "UTF-8")
`%||%` <- function(a, b) if (is.null(a)) b else a

# ---- Data ------------------------------------------------------------------
raw <- read.csv("data.csv", stringsAsFactors = FALSE)
raw <- raw[!is.na(raw$Values), ]
get_series <- function(name) { s <- raw[raw$Indicatori == name, c("Jahr", "Values")]; s[order(s$Jahr), ] }

PROJ <- names(PROJ_LABELS$de)
SZ   <- names(SZ_LABELS$de)
START <- 2025; END <- 2060; X0 <- 2000
years <- START:END

hist <- get_series("Produktion_bereinigt_00_bis17_est"); hist <- hist[hist$Jahr <= START, ]
IST_2025 <- hist$Values[hist$Jahr == START]

TARGET <- get_series("Obiettivi_Mantelerlass")                       # 2035: 37.9, 2050: 39.2 TWh
target_fun <- approxfun(c(START, TARGET$Jahr), c(IST_2025, TARGET$Values), rule = 2)
interp <- function(s, x) approx(s$Jahr, s$Values, xout = x, rule = 2)$y

# Scenario anchored on the 2025 production; Sz losses (cumulative GWh) in TWh
compute <- function(proj, sz, sz_rel = TRUE) {
  p <- get_series(proj); s <- get_series(sz)
  py <- interp(p, years)
  level <- IST_2025 + (py - py[1])
  loss <- (interp(s, years) - if (sz_rel) s$Values[s$Jahr == START] else 0) / 1000
  corr <- level - loss
  targ <- target_fun(years)
  data.frame(Jahr = years, proj = level, loss = loss, corr = corr, target = targ, gap = corr - targ)
}

# ---- Helpers ---------------------------------------------------------------
tr <- function(lang, key, ...) {
  s <- TR[[lang]][[key]]; a <- list(...)
  for (k in names(a)) s <- gsub(paste0("{", k, "}"), a[[k]], s, fixed = TRUE)
  s
}
fmt <- function(x, d = 2, lang = "de") formatC(x, format = "f", digits = d, decimal.mark = if (lang == "fr") "," else ".")
fsign <- function(x, d = 2, lang = "de") paste0(ifelse(x >= 0, "+", "-"), fmt(abs(x), d, lang))
plab <- function(lang, id) unname(PROJ_LABELS[[lang]][id])
slab <- function(lang, id) unname(SZ_LABELS[[lang]][id])
wrap <- function(x, width = 26) vapply(x, function(s) paste(strwrap(s, width), collapse = "<br>"), "", USE.NAMES = FALSE)

COL <- list(hist = "black", proj = "#2C7FB8", proj_light = "#9ECAE1", corr = "#08306B", target = "#E4572E",
            loss = "#6A51A3", short = "rgba(178,24,43,0.32)", short_s = "#B2182B", surplus_s = "#1A9850")
FONT <- list(family = "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif", size = 13)
SEP <- function(lang) if (lang == "fr") ", " else ".'"

# Newer plotly.js (2.35, bundled in www/plotlyjs) for one legend per panel
PLOTLY_JS <- htmltools::htmlDependency("plotly-main", "2.35.2", src = c(href = "plotlyjs"),
                                       script = "plotly-2.35.2.min.js")
# plotly (R) 4.10 does not know the plotly.js >= 2.22 trace attribute "legend"; register it to avoid warnings
try(local({
  ns <- asNamespace("plotly"); S <- get("Schema", envir = ns)
  for (tp in c("scatter", "bar", "heatmap")) S$traces[[tp]]$attributes$legend <- list(valType = "subplotid", dflt = "legend")
  unlockBinding("Schema", ns); assign("Schema", S, envir = ns); lockBinding("Schema", ns)
}), silent = TRUE)
finish <- function(p) {
  p <- config(p, displaylogo = FALSE, responsive = TRUE, modeBarButtonsToRemove = c("lasso2d", "select2d", "autoScale2d"),
              toImageButtonOptions = list(format = "png", scale = 2))
  b <- plotly_build(p)
  b$dependencies <- lapply(b$dependencies, function(d) if (identical(d$name, "plotly-main")) PLOTLY_JS else d)
  b
}

# ---- Time figure -------------------------------------------------------------
gap_path <- function(d, yr) {
  x <- seq(START, yr, by = 0.1); if (tail(x, 1) < yr) x <- c(x, yr)
  c1 <- approx(d$Jahr, d$corr, x)$y; tg <- approx(d$Jahr, d$target, x)$y
  hi <- pmax(c1, tg)
  xs <- c(x, rev(x)); ys <- c(c1, rev(hi))
  paste0("M", paste(sprintf("%.3f,%.4f", xs, ys), collapse = "L"), "Z")
}

# Series that are cut at the cursor (sent to the browser animation as well)
anim_series <- function(d, lang) list(
  p1_proj = list(y = d$proj, text = rep("", nrow(d))),
  p2_proj = list(y = d$proj, text = rep("", nrow(d))),
  p2_corr = list(y = d$corr, text = paste0(tr(lang, "minder"), ": ", fsign(-d$loss, 2, lang), " TWh")),
  p3_corr = list(y = d$corr, text = paste0(tr(lang, "gap"), ": ", fsign(d$gap, 2, lang), " TWh"))
)

build_time <- function(d, yr, s) {
  lang <- s$lang
  ser <- anim_series(d, lang); keep <- d$Jahr <= yr
  cutx <- d$Jahr[keep]
  cuts <- lapply(ser, function(z) list(x = cutx, y = z$y[keep], text = z$text[keep]))

  panels <- c("p1", "p2", "p3")
  gap <- 0.135; h <- (1 - gap * 2) / 3
  dom <- setNames(lapply(1:3, function(i) { top <- 1 - (i - 1) * (h + gap); c(top - h, top) }), panels)
  ax <- c(p1 = "y", p2 = "y2", p3 = "y3"); xa <- c(p1 = "x", p2 = "x2", p3 = "x3")
  lg <- c(p1 = "legend", p2 = "legend2", p3 = "legend3")

  rng <- range(c(hist$Values, d$proj, d$corr, d$target, TARGET$Values), na.rm = TRUE)
  rng <- c(floor((rng[1] - 0.3) * 2) / 2, ceiling((rng[2] + 0.3) * 2) / 2)

  hv <- function(extra = FALSE) paste0("%{y:.2f} TWh", if (extra) "<br>%{text}" else "", "<extra>%{fullData.name}</extra>")
  p <- plot_ly()
  add_line <- function(p, panel, x, y, name, color, width = 2, meta = NULL, text = NULL, hover = TRUE, extra = FALSE) {
    add_trace(p, type = "scatter", mode = "lines", x = x, y = y, name = name, xaxis = xa[[panel]], yaxis = ax[[panel]],
              line = list(color = color, width = width), meta = meta, text = text,
              legendgroup = paste(panel, name),
              hovertemplate = if (hover) hv(extra) else NULL, hoverinfo = if (hover) NULL else "skip")
  }
  add_dots <- function(p, panel) add_trace(p, type = "scatter", mode = "markers", x = TARGET$Jahr, y = TARGET$Values,
    xaxis = xa[[panel]], yaxis = ax[[panel]], name = tr(lang, "tdot"), legendgroup = paste(panel, "t"),
    marker = list(color = COL$target, size = 11, line = list(color = "white", width = 1.5)), hovertemplate = hv())

  n_hist <- tr(lang, "hist"); n_corr <- tr(lang, "corr")
  # Panel 1: absolute scenario + Mantelerlass target points
  p <- add_line(p, "p1", hist$Jahr, hist$Values, n_hist, COL$hist)
  p <- add_line(p, "p1", cuts$p1_proj$x, cuts$p1_proj$y, tr(lang, "proj1", study = STUDY[[lang]], name = plab(lang, s$proj)),
                COL$proj, 2.6, meta = "p1_proj")
  p <- add_dots(p, "p1")
  # Panel 2: uncorrected vs corrected
  p <- add_line(p, "p2", hist$Jahr, hist$Values, n_hist, COL$hist, hover = FALSE)
  p <- add_line(p, "p2", cuts$p2_proj$x, cuts$p2_proj$y, tr(lang, "proj2"), COL$proj_light, 2.2, meta = "p2_proj")
  p <- add_line(p, "p2", cuts$p2_corr$x, cuts$p2_corr$y, n_corr, COL$corr, 3, meta = "p2_corr",
                text = cuts$p2_corr$text, extra = TRUE)
  # Panel 3: target path vs corrected; the gap is a shape (shapes[1]), legend entry below
  p <- add_line(p, "p3", hist$Jahr, hist$Values, n_hist, COL$hist, hover = FALSE)
  tx <- seq(START, END, 0.5)
  p <- add_line(p, "p3", tx, target_fun(tx), tr(lang, "tline"), COL$target, 2.4)
  p <- add_line(p, "p3", cuts$p3_corr$x, cuts$p3_corr$y, n_corr, COL$corr, 3, meta = "p3_corr",
                text = cuts$p3_corr$text, extra = TRUE)
  p <- add_dots(p, "p3")
  p <- add_trace(p, type = "scatter", mode = "lines", x = c(X0 - 9, X0 - 8, X0 - 8), y = rep(mean(rng), 3),
                 xaxis = "x3", yaxis = "y3", name = tr(lang, "short"), fill = "toself", fillcolor = COL$short,
                 line = list(width = 0, color = COL$short), legendgroup = "p3 gap", hoverinfo = "skip")

  ptitle <- c(p1 = tr(lang, "p1", study = STUDY[[lang]]), p2 = tr(lang, "p2", sz = slab(lang, s$sz)), p3 = tr(lang, "p3"))
  lay <- list(font = FONT, separators = SEP(lang), hovermode = "x unified", plot_bgcolor = "white",
              paper_bgcolor = "white", margin = list(l = 64, r = 24, t = 34, b = 70), showlegend = TRUE,
              shapes = list(list(type = "line", xref = "x", yref = "paper", x0 = yr, x1 = yr, y0 = 0, y1 = 1.02,
                                 line = list(color = "#222", width = 1.8)),
                            list(type = "path", xref = "x3", yref = "y3", path = gap_path(d, yr), layer = "below",
                                 fillcolor = COL$short, line = list(width = 0))),
              annotations = list(list(x = yr, xref = "x", y = 1.02, yref = "paper", text = paste0("<b>", yr, "</b>"),
                                      showarrow = FALSE, yanchor = "bottom", font = list(size = 14))))
  for (i in 1:3) {
    pn <- panels[i]
    xn <- if (i == 1) "xaxis" else paste0("xaxis", i)
    yn <- if (i == 1) "yaxis" else paste0("yaxis", i)
    lay[[xn]] <- list(domain = c(0, 1), anchor = ax[[pn]], range = c(X0 - 0.5, END + 0.5), tickvals = seq(X0, END, 5),
                      ticks = "outside", ticklen = 5, showgrid = FALSE, showline = TRUE, linecolor = "#444",
                      zeroline = FALSE, fixedrange = TRUE)
    if (i > 1) lay[[xn]]$matches <- "x"
    lay[[yn]] <- list(domain = dom[[pn]], anchor = xa[[pn]], range = rng, title = list(text = "<b>TWh</b>", standoff = 6),
                      dtick = 1, gridcolor = "#E5E5E5", zeroline = FALSE, showline = TRUE, linecolor = "#444",
                      ticks = "outside", fixedrange = TRUE)
    lay$annotations[[length(lay$annotations) + 1]] <-
      list(text = paste0("<b>", ptitle[[pn]], "</b>"), x = 0, xref = "paper", xanchor = "left",
           y = dom[[pn]][2] + 0.008, yref = "paper", yanchor = "bottom", showarrow = FALSE, font = list(size = 14))
  }
  p <- do.call(layout, c(list(p), lay))
  b <- finish(p)
  b$x$data <- b$x$data[vapply(b$x$data, function(z) !is.null(z$type), TRUE)]
  # one legend under each panel
  for (i in seq_along(b$x$data)) {
    ya <- b$x$data[[i]]$yaxis %||% "y"
    b$x$data[[i]]$legend <- lg[[names(ax)[ax == ya]]]
  }
  for (i in 1:3) {
    b$x$layout[[lg[[i]]]] <- list(orientation = "h", x = 0, xanchor = "left", y = dom[[i]][1] - 0.038, yanchor = "top",
                                  yref = "paper", font = list(size = 12), bgcolor = "rgba(255,255,255,0)",
                                  traceorder = "normal")
  }
  metas <- vapply(b$x$data, function(z) if (is.null(z$meta)) "" else as.character(z$meta)[1], "")
  list(plot = b, idx = as.list(setNames(which(metas != "") - 1L, metas[metas != ""])))
}

# ---- On-target numbers -------------------------------------------------------
on_target <- function(d, yr, lang) {
  nxt <- TARGET$Jahr[TARGET$Jahr > yr]
  row <- d[d$Jahr == yr, ]
  out <- list()
  if (length(nxt)) {
    T <- min(nxt); rT <- d[d$Jahr == T, ]; tv <- TARGET$Values[TARGET$Jahr == T]; n <- T - yr
    net <- (tv - row$corr) / n; addloss <- (rT$loss - row$loss) / n; scen <- (rT$proj - row$proj) / n
    out$req_title <- tr(lang, "req_title", T = T)
    out$req_val <- paste(fmt(net + addloss, 3, lang), tr(lang, "per_year"))
    out$req_sub <- tr(lang, "req_sub", net = fmt(net, 3, lang), loss = fmt(addloss, 3, lang),
                      scen = paste(fmt(scen, 3, lang), tr(lang, "per_year")))
    out$req_bad <- (net + addloss) > scen
  } else {
    T <- max(TARGET$Jahr)
    out$req_title <- tr(lang, "req_done", T = T)
    out$req_val <- paste(fsign(row$gap, 2, lang), "TWh")
    out$req_sub <- tr(lang, "req_done_sub", gap = paste(fsign(row$gap, 2, lang), "TWh"))
    out$req_bad <- row$gap < 0
  }
  xs <- c(START, TARGET$Jahr); ys <- c(IST_2025, TARGET$Values)
  segs <- lapply(seq_len(length(xs) - 1), function(i) list(a = xs[i], b = xs[i + 1], m = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i])))
  cur <- which(vapply(segs, function(s) yr >= s$a && yr < s$b, TRUE))
  out$slope_val <- paste(if (length(cur)) fmt(segs[[cur]]$m, 3, lang) else "0", tr(lang, "per_year"))
  parts <- vapply(seq_along(segs), function(i) {
    t <- paste0(segs[[i]]$a, "–", segs[[i]]$b, ": ", fmt(segs[[i]]$m, 3, lang), " ", tr(lang, "per_year"))
    if (length(cur) && i == cur) paste0("<b>", t, "</b>") else t
  }, "")
  if (!length(cur)) parts <- c(parts, paste0("<b>", tr(lang, "slope_none", T = max(xs)), "</b>"))
  out$slope_sub <- paste(parts, collapse = " · ")
  out
}

# ---- UI --------------------------------------------------------------------
dl_buttons <- function(id) {
  div(class = "d-flex gap-1 align-items-center justify-content-end",
      span(class = "small text-muted me-1", icon("download")),
      lapply(c("png", "pdf", "svg"), function(f)
        tags$button(type = "button", class = "btn btn-sm btn-outline-secondary",
                    onclick = sprintf("exportPlot('%s','%s')", id, f), toupper(f))))
}

# Boxes are filled and updated by www/anim.js, in sync with the animation (no round trip to R)
kbox <- function(id, bg, sub = FALSE) {
  div(id = id, class = "kbox", style = paste0("background:", bg),
      div(class = "kbox-title", id = paste0(id, "_t"), HTML("&nbsp;")),
      div(class = "kbox-value", id = paste0(id, "_v"), HTML("&nbsp;")),
      if (sub) div(class = "kbox-sub", id = paste0(id, "_s")))
}

player <- div(
  class = "player card shadow-sm mb-3",
  div(class = "card-body d-flex align-items-center gap-4 py-3",
      tags$button(id = "play_btn", type = "button", class = "btn btn-primary rounded-circle play-btn",
                  `data-play` = "Abspielen", `data-pause` = "Pause", title = "Abspielen",
                  span(class = "ico-play", icon("play")), span(class = "ico-pause", style = "display:none", icon("pause"))),
      div(class = "text-center",
          div(class = "small text-muted text-uppercase", textOutput("l_year", inline = TRUE)),
          div(id = "yr_label", class = "yr-label", START)),
      div(class = "flex-grow-1",
          tags$input(id = "yr_range", type = "range", class = "form-range", min = START, max = END, step = 0.05, value = START),
          div(class = "d-flex justify-content-between small text-muted tick-row",
              lapply(seq(START, END, 5), function(y) span(y)))))
)

ui <- page_sidebar(
  title = textOutput("app_title", inline = TRUE),
  window_title = "Wasserkraft / Force hydraulique",
  fillable = FALSE,
  theme = bs_theme(version = 5, bootswatch = "flatly", base_font = font_collection("system-ui", "sans-serif")),
  tags$head(
    tags$script(src = "jspdf.umd.min.js"),
    tags$script(src = "svg2pdf.umd.min.js"),
    tags$script(src = "export.js"),
    tags$script(src = "anim.js"),
    tags$style(HTML("
      .player{position:sticky;top:0;z-index:20;border:2px solid #2C7FB8}
      .play-btn{width:64px;height:64px;font-size:1.6rem;display:flex;align-items:center;justify-content:center;flex:none}
      .yr-label{font-size:2.6rem;font-weight:700;line-height:1;font-variant-numeric:tabular-nums;min-width:4ch}
      #yr_range{height:2rem}
      #yr_range::-webkit-slider-thumb{width:1.4rem;height:1.4rem;margin-top:-.45rem}
      .tick-row{padding:0 .5rem}
      .kbox{color:#fff;border-radius:.5rem;padding:1rem 1.25rem;height:100%;transition:background-color .2s}
      .kbox-title{font-size:.95rem;opacity:.95}
      .kbox-value{font-size:1.7rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.25}
      .kbox-sub{font-size:.85rem;opacity:.9;margin-top:.25rem}
      .kpi-sub{font-size:.85rem;opacity:.9}
      .accordion-button{font-weight:600}
    "))
  ),
  sidebar = sidebar(
    width = 330,
    radioButtons("lang", "Sprache / Langue", c("Deutsch" = "de", "Français" = "fr"), inline = TRUE),
    selectInput("proj", textOutput("l_proj", inline = TRUE), setNames(PROJ, PROJ_LABELS$de), selected = "Zero_Basis_KKW60"),
    selectInput("sz", textOutput("l_sz", inline = TRUE), setNames(SZ, SZ_LABELS$de)),
    hr(),
    checkboxInput("sz_rel", textOutput("l_sz_rel", inline = TRUE), TRUE),
    div(class = "small text-muted", textOutput("sz_note"))
  ),
  player,
  div(class = "row g-3 mb-3",
      div(class = "col-md-4", kbox("vb_proj", COL$proj)),
      div(class = "col-md-4", kbox("vb_loss", COL$loss)),
      div(class = "col-md-4", kbox("vb_gap", COL$short_s))),
  navset_card_underline(
    id = "tabs",
    nav_panel(value = "time", title = textOutput("tab_time", inline = TRUE),
              card_body(class = "p-1", dl_buttons("p_time"), plotlyOutput("p_time", height = "1080px")),
              div(class = "row g-3 mt-1",
                  div(class = "col-md-6", kbox("kp_req", "#7F1D1D", sub = TRUE)),
                  div(class = "col-md-6", kbox("kp_slope", "#374151", sub = TRUE))),
              uiOutput("notes_time")),
    nav_panel(value = "bridge", title = textOutput("tab_bridge", inline = TRUE),
              card_body(class = "p-1", dl_buttons("p_bridge"), plotlyOutput("p_bridge", height = "600px")),
              uiOutput("notes_bridge")),
    nav_panel(value = "matrix", title = textOutput("tab_matrix", inline = TRUE),
              card_body(class = "p-1", dl_buttons("p_matrix"), plotlyOutput("p_matrix", height = "640px")),
              uiOutput("notes_matrix"))
  )
)

# ---- Server ----------------------------------------------------------------
server <- function(input, output, session) {

  observe({   # ?lang=fr in the URL
    q <- parseQueryString(session$clientData$url_search)
    if (!is.null(q$lang) && q$lang %in% c("de", "fr")) updateRadioButtons(session, "lang", selected = q$lang)
  })

  L <- reactive(input$lang %||% "de")
  yr <- reactive({ y <- input$year %||% START; min(max(round(y), START), END) })
  dat <- reactive(compute(input$proj, input$sz, isTRUE(input$sz_rel)))
  now <- reactive({ d <- dat(); d[d$Jahr == yr(), ] })

  # ---- language
  observeEvent(input$lang, {
    l <- L()
    updateSelectInput(session, "proj", choices = setNames(PROJ, PROJ_LABELS[[l]]), selected = input$proj)
    updateSelectInput(session, "sz", choices = setNames(SZ, SZ_LABELS[[l]]), selected = input$sz)
    session$sendCustomMessage("player-labels", list(play = tr(l, "play"), pause = tr(l, "pause")))
  }, ignoreInit = TRUE)
  for (k in c("proj", "sz", "sz_rel", "year")) local({
    key <- k; id <- paste0("l_", key)
    output[[id]] <- renderText(tr(L(), key))
    outputOptions(output, id, suspendWhenHidden = FALSE)
  })
  output$app_title <- renderText(tr(L(), "title"))
  output$sz_note <- renderText(tr(L(), "sz_note"))
  output$tab_time <- renderText(tr(L(), "tab_time"))
  output$tab_bridge <- renderText(tr(L(), "tab_bridge"))
  output$tab_matrix <- renderText(tr(L(), "tab_matrix"))

  # ---- per-year values for boxes, KPIs and export footer, sent once per scenario / language
  observe({
    l <- L(); d <- dat()
    strip <- function(x) gsub("</?b>", "", x)
    src <- paste0("<span style='color:#666'>", tr(l, "src_short"), "</span>")
    base <- paste0(plab(l, input$proj), " · ", slab(l, input$sz), " · ", tr(l, "target_name"))
    sub <- paste0("<br><span style='font-size:13px;font-weight:normal'>", base, "</span>")
    fr <- lapply(seq_len(nrow(d)), function(i) {
      y <- d$Jahr[i]; k <- on_target(d, y, l)
      list(proj = paste(fmt(d$proj[i], 2, l), "TWh"), loss = paste(fsign(-d$loss[i], 2, l), "TWh"),
           gap = paste(fsign(d$gap[i], 2, l), "TWh"), gap_t = tr(l, "vb_gap", yr = y), gap_neg = d$gap[i] < 0,
           req_t = k$req_title, req_v = k$req_val, req_s = k$req_sub, req_bad = k$req_bad,
           slope_v = k$slope_val, slope_s = k$slope_sub,
           ex_title = paste0(tr(l, "title"), " – ", y, sub),
           ex_footer = paste0("<b>", k$req_title, ": ", k$req_val, "</b>  (", strip(k$req_sub), ")<br>",
                              "<b>", tr(l, "slope_title"), ":</b> ", strip(k$slope_sub), "<br>", src),
           ex_file = paste0("wasserkraft_", input$proj, "_", substr(input$sz, 1, 3), "_", y))
    })
    session$sendCustomMessage("box-data", list(
      start = START, proj_t = tr(l, "vb_proj"), loss_t = tr(l, "vb_loss"), slope_t = tr(l, "slope_title"),
      col_neg = COL$short_s, col_pos = COL$surplus_s, frames = fr))
  })

  # ---- time chart: R renders on settings change; the browser animates the cursor
  output$p_time <- renderPlotly({
    l <- L(); d <- dat()
    r <- build_time(d, isolate(yr()), list(lang = l, proj = input$proj, sz = input$sz))
    ser <- anim_series(d, l)
    session$sendCustomMessage("anim-data", list(
      idx = r$idx, years = d$Jahr, corr = d$corr, target = d$target,
      series = lapply(ser, function(z) list(y = z$y, text = I(z$text)))))
    r$plot
  })

  # ---- cumulative (bridge)
  output$p_bridge <- renderPlotly({
    n <- now(); l <- L(); y <- yr()
    start <- IST_2025; g <- n$proj - start; loss <- -n$loss
    labs <- c(tr(l, "b_start"), tr(l, "proj1", study = STUDY[[l]], name = plab(l, input$proj)), slab(l, input$sz),
              tr(l, "b_corr", yr = y), tr(l, "b_target", yr = y))
    lo <- floor(min(start, n$corr, n$target, start + g) - 1.5)
    top <- c(start, start + g, start + g + loss, n$corr, n$target)
    bot <- c(lo, start, start + g, lo, lo)
    base <- pmin(top, bot); hgt <- abs(top - bot)
    val <- c(fmt(start, 2, l), fsign(g, 2, l), fsign(loss, 2, l), fmt(n$corr, 2, l), fmt(n$target, 2, l))
    cols <- c("#9CA3AF", COL$proj, COL$loss, COL$corr, COL$target)
    gc <- if (n$gap < 0) COL$short_s else COL$surplus_s
    p <- plot_ly(x = 1:5, y = hgt, base = base, type = "bar", marker = list(color = cols), width = 0.7,
                 text = paste(val, "TWh"), customdata = labs, textposition = "none", showlegend = FALSE,
                 hovertemplate = "%{customdata}: %{text}<extra></extra>")
    ann <- lapply(1:5, function(i) list(x = i, y = max(top[i], bot[i]), text = paste0("<b>", val[i], "</b>"),
                                         showarrow = FALSE, yanchor = "bottom", yshift = 2))
    ann[[6]] <- list(x = 4.5, y = n$target, ax = 4.5, ay = n$corr, xref = "x", yref = "y", axref = "x", ayref = "y",
                     text = "", showarrow = TRUE, arrowhead = 2, arrowside = "end+start", arrowcolor = gc, arrowwidth = 2)
    ann[[7]] <- list(x = 4.5, y = (n$corr + n$target) / 2, text = paste0("<b>", fsign(n$gap, 2, l), " TWh</b>"),
                     showarrow = FALSE, bgcolor = "white", bordercolor = gc, font = list(color = gc, size = 14))
    shp <- lapply(1:3, function(i) list(type = "line", x0 = i + 0.35, x1 = i + 0.65, y0 = top[i], y1 = top[i],
                                        line = list(color = "#888", width = 1)))
    shp[[4]] <- list(type = "line", x0 = 4.35, x1 = 4.65, y0 = n$corr, y1 = n$corr, line = list(color = "#888", width = 1))
    layout(p, font = FONT, separators = SEP(l),
           title = list(text = paste0("<b>", tr(l, "b_title", yr = y), "</b>"), x = 0.01, xanchor = "left", font = list(size = 15)),
           xaxis = list(tickvals = 1:5, ticktext = wrap(labs, 20), tickangle = 0, fixedrange = TRUE, showgrid = FALSE),
           yaxis = list(title = list(text = "<b>TWh</b>"), range = c(lo, max(top) + 0.7), fixedrange = TRUE,
                        gridcolor = "#E5E5E5", zeroline = FALSE),
           annotations = ann, shapes = shp, margin = list(t = 60, l = 64, r = 20, b = 90),
           plot_bgcolor = "white", paper_bgcolor = "white") |> finish()
  })

  # ---- matrix
  output$p_matrix <- renderPlotly({
    y <- yr(); l <- L()
    z <- sapply(SZ, function(sz) sapply(PROJ, function(pr) { d <- compute(pr, sz, isTRUE(input$sz_rel)); d$gap[d$Jahr == y] }))
    z <- z[rev(seq_len(nrow(z))), , drop = FALSE]
    ylab <- plab(l, rownames(z)); xlab <- wrap(slab(l, SZ), 22)
    lim <- max(abs(z), 0.5)
    ann <- list()
    for (i in seq_len(nrow(z))) for (j in seq_len(ncol(z)))
      ann[[length(ann) + 1]] <- list(x = xlab[j], y = ylab[i], text = fsign(z[i, j], 2, l), showarrow = FALSE,
                                     font = list(color = if (abs(z[i, j]) > 0.55 * lim) "white" else "#222", size = 13))
    si <- which(rownames(z) == input$proj) - 1; sj <- which(SZ == input$sz) - 1
    hov <- outer(seq_len(nrow(z)), seq_len(ncol(z)), Vectorize(function(i, j)
      paste0(ylab[i], " · ", slab(l, SZ[j]), "<br>", fsign(z[i, j], 2, l), " TWh")))
    plot_ly(x = xlab, y = ylab, z = z, type = "heatmap", zmid = 0, zmin = -lim, zmax = lim, text = hov,
            hovertemplate = "%{text}<extra></extra>", xgap = 2, ygap = 2,
            colorscale = list(c(0, COL$short_s), c(0.5, "#F7F7F7"), c(1, COL$surplus_s)),
            colorbar = list(title = list(text = "TWh"))) |>
      layout(font = FONT, separators = SEP(l),
             title = list(text = paste0("<b>", tr(l, "m_title", yr = y), "</b>"), x = 0.01, xanchor = "left", font = list(size = 15)),
             xaxis = list(fixedrange = TRUE, side = "top", tickangle = 0), yaxis = list(fixedrange = TRUE),
             annotations = ann, margin = list(t = 130, l = 140, r = 20, b = 20),
             shapes = list(list(type = "rect", xref = "x", yref = "y", x0 = sj - 0.5, x1 = sj + 0.5,
                                y0 = si - 0.5, y1 = si + 0.5, line = list(color = "black", width = 3))),
             plot_bgcolor = "white", paper_bgcolor = "white") |> finish()
  })

  # ---- export metadata (title + footer for PNG / PDF / SVG)
  observe({
    l <- L(); y <- yr()
    base <- paste0(plab(l, input$proj), " · ", slab(l, input$sz), " · ", tr(l, "target_name"))
    src <- paste0("<span style='color:#666'>", tr(l, "src_short"), "</span>")
    fn <- paste0("wasserkraft_", input$proj, "_", substr(input$sz, 1, 3), "_", y)
    sub <- paste0("<br><span style='font-size:13px;font-weight:normal'>", base, "</span>")
    session$sendCustomMessage("export-meta", list(id = "p_bridge", title = paste0(tr(l, "title"), sub), footer = src,
                                                 filename = paste0(fn, "_kumuliert"), width = 1300, height = 760))
    session$sendCustomMessage("export-meta", list(id = "p_matrix", title = paste0(tr(l, "title"), sub), footer = src,
                                                 filename = paste0("wasserkraft_matrix_", y), width = 1300, height = 820))
  })

  # ---- notes per tab (closed by default)
  notes_ui <- function(tab) {
    l <- L()
    card(class = "mt-2", card_header(tr(l, "notes")),
         do.call(accordion, c(lapply(NOTES[[l]][[tab]], function(x) accordion_panel(x$title, HTML(x$body))),
                              list(open = FALSE, multiple = TRUE))))
  }
  output$notes_time <- renderUI(notes_ui("time"))
  output$notes_bridge <- renderUI(notes_ui("bridge"))
  output$notes_matrix <- renderUI(notes_ui("matrix"))
}

shinyApp(ui, server)
