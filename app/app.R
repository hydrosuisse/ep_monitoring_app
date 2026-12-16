# Wasserkraft: Produktionsszenarien, Minderproduktion und Zielpfad (DE / FR)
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

TARGETS <- list(ES2050 = get_series("Obiettivi_ES2050"),
                Mantelerlass = get_series("Obiettivi_Mantelerlass"),
                ES2050_p = get_series("Obiettivi_ES2050_plus1.47TWh"),
                Mantelerlass_p = get_series("Obiettivi_Mantelerlass_plus1.47TWh"))
TCOL <- c(ES2050 = "#B2182B", Mantelerlass = "#E4572E")

target_fun <- function(key) {
  tp <- TARGETS[[key]]
  approxfun(c(START, tp$Jahr), c(IST_2025, tp$Values), rule = 2)
}
interp <- function(s, x) approx(s$Jahr, s$Values, xout = x, rule = 2)$y

compute <- function(proj, sz, tkey, sz_rel = TRUE, anchor = FALSE) {
  p <- get_series(proj); s <- get_series(sz)
  py <- interp(p, years)
  level <- if (anchor) IST_2025 + (py - py[1]) else py
  loss <- (interp(s, years) - if (sz_rel) s$Values[s$Jahr == START] else 0) / 1000   # GWh -> TWh
  corr <- level - loss
  targ <- target_fun(tkey)(years)
  data.frame(Jahr = years, proj = level, loss = loss, corr = corr, target = targ, gap = corr - targ)
}
fine <- function(d, by = 0.05) {
  x <- seq(START, END, by = by)
  data.frame(Jahr = x, corr = approx(d$Jahr, d$corr, x)$y, target = approx(d$Jahr, d$target, x)$y)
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
tlab <- function(lang, key) unname(TARGET_LABELS[[lang]][key])

COL <- list(hist = "black", proj = "#2C7FB8", proj_light = "#9ECAE1", corr = "#08306B",
            short = "rgba(178,24,43,0.32)", surplus = "rgba(26,152,80,0.32)",
            short_s = "#B2182B", surplus_s = "#1A9850")
FONT <- list(family = "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif", size = 13)
CONFIG <- function(p) config(p, displaylogo = FALSE,
                             modeBarButtonsToRemove = c("lasso2d", "select2d", "autoScale2d"),
                             toImageButtonOptions = list(format = "png", scale = 2))

# ---- Time figure -------------------------------------------------------------
# Gap areas are drawn as SVG path shapes (no tooltips, cheap to update)
gap_paths <- function(f, yr) {
  fc <- f[f$Jahr <= yr + 1e-9, ]
  top <- pmax(fc$corr, fc$target)
  poly <- function(lower) {
    xs <- c(fc$Jahr, rev(fc$Jahr)); ys <- c(lower, rev(top))
    paste0("M", paste(sprintf("%.3f,%.4f", xs, ys), collapse = "L"), "Z")
  }
  list(short = poly(fc$corr), surplus = poly(fc$target))
}
# Dynamic traces (cut at the cursor year); everything else is static.
dyn_arrays <- function(d, f, yr, lang) {
  dc <- d[d$Jahr <= yr, ]; fc <- f[f$Jahr <= yr + 1e-9, ]
  blank <- function(n) rep("", n)
  list(
    p1_proj   = list(x = dc$Jahr, y = dc$proj, text = blank(nrow(dc))),
    p2_proj   = list(x = dc$Jahr, y = dc$proj, text = blank(nrow(dc))),
    p2_corr   = list(x = dc$Jahr, y = dc$corr,
                     text = paste0(tr(lang, "minder"), ": ", fsign(-dc$loss, 2, lang), " TWh")),
    p3_corr   = list(x = dc$Jahr, y = dc$corr,
                     text = paste0(tr(lang, "gap"), ": ", fsign(dc$gap, 2, lang), " TWh"))
  )
}

build_time <- function(d, yr, s) {
  lang <- s$lang; f <- fine(d); dyn <- dyn_arrays(d, f, yr, lang); gp <- gap_paths(f, yr)
  tkey <- s$tkey; tbase <- s$target
  tcol <- TCOL[[tbase]]
  panels <- if (s$mid) c("p1", "p2", "p3") else c("p1", "p3")
  n <- length(panels); gap <- 0.085; h <- (1 - gap * (n - 1)) / n
  dom <- lapply(seq_len(n), function(i) { top <- 1 - (i - 1) * (h + gap); c(top - h, top) })
  names(dom) <- panels
  ax <- setNames(paste0("y", c("", seq_len(n)[-1])), panels)   # y, y2, y3
  xa <- setNames(paste0("x", c("", seq_len(n)[-1])), panels)

  # shared y range (fixed during animation)
  tp_all <- do.call(rbind, TARGETS[c("ES2050", "Mantelerlass", tkey)])
  rng <- range(c(hist$Values, d$proj, d$corr, d$target, tp_all$Values), na.rm = TRUE)
  rng <- c(floor((rng[1] - 0.3) * 2) / 2, ceiling((rng[2] + 0.3) * 2) / 2)

  hv <- function(extra = TRUE) paste0("%{y:.2f} TWh", if (extra) "<br>%{text}" else "", "<extra>%{fullData.name}</extra>")
  p <- plot_ly()
  add_line <- function(p, panel, x, y, name, color, width = 2, meta = NULL, show = TRUE, text = NULL,
                       hover = TRUE, extra = FALSE, group = name, dash = "solid", fill = NULL, fillcolor = NULL) {
    add_trace(p, type = "scatter", mode = "lines", x = x, y = y, name = name, xaxis = xa[[panel]], yaxis = ax[[panel]],
              line = list(color = color, width = width, dash = dash), meta = meta, text = text,
              showlegend = show, legendgroup = group,
              hovertemplate = if (hover) hv(extra) else NULL, hoverinfo = if (hover) NULL else "skip",
              fill = fill, fillcolor = fillcolor)
  }
  n_hist <- tr(lang, "hist")
  n_proj1 <- tr(lang, "proj1", study = STUDY[[lang]], name = plab(lang, s$proj))
  n_proj2 <- tr(lang, "proj2"); n_corr <- tr(lang, "corr")
  n_tline <- tr(lang, "tline", t = tlab(lang, tbase))

  # Panel 1: absolute scenario + uncorrected target points
  p <- add_line(p, "p1", hist$Jahr, hist$Values, n_hist, COL$hist, 2)
  p <- add_line(p, "p1", dyn$p1_proj$x, dyn$p1_proj$y, n_proj1, COL$proj, 2.6, meta = "p1_proj")
  for (k in c("ES2050", "Mantelerlass")) {
    tp <- TARGETS[[k]]
    p <- add_trace(p, type = "scatter", mode = "markers", x = tp$Jahr, y = tp$Values, xaxis = xa[["p1"]], yaxis = ax[["p1"]],
                   name = tr(lang, "tdot", t = tlab(lang, k)), legendgroup = paste0("t", k),
                   marker = list(color = TCOL[[k]], size = 11, line = list(color = "white", width = 1.5)),
                   hovertemplate = hv(FALSE))
  }
  # Panel 2: uncorrected vs corrected
  if (s$mid) {
    p <- add_line(p, "p2", hist$Jahr, hist$Values, n_hist, COL$hist, 2, show = FALSE, hover = FALSE)
    p <- add_line(p, "p2", dyn$p2_proj$x, dyn$p2_proj$y, n_proj2, COL$proj_light, 2.2, meta = "p2_proj")
    p <- add_line(p, "p2", dyn$p2_corr$x, dyn$p2_corr$y, n_corr, COL$corr, 3, meta = "p2_corr",
                  text = dyn$p2_corr$text, extra = TRUE)
  }
  # Panel 3: target path vs corrected; gap areas (only areas in the figure)
  p <- add_line(p, "p3", hist$Jahr, hist$Values, n_hist, COL$hist, 2, show = FALSE, hover = FALSE)
  # legend-only entries for the two gap areas
  for (k in c("short", "surplus"))
    p <- add_trace(p, type = "scatter", mode = "lines", x = c(X0 - 9, X0 - 8, X0 - 8), y = rep(mean(rng), 3), xaxis = xa[["p3"]], yaxis = ax[["p3"]],
                   name = tr(lang, k), fill = "toself", fillcolor = COL[[k]], line = list(width = 0, color = COL[[k]]),
                   hoverinfo = "skip")
  ft <- fine(d, 0.25)
  p <- add_line(p, "p3", ft$Jahr, ft$target, n_tline, tcol, 2.4)
  p <- add_line(p, "p3", dyn$p3_corr$x, dyn$p3_corr$y, n_corr, COL$corr, 3, meta = "p3_corr",
                text = dyn$p3_corr$text, extra = TRUE, show = !s$mid)
  tps <- TARGETS[[tkey]]
  p <- add_trace(p, type = "scatter", mode = "markers", x = tps$Jahr, y = tps$Values, xaxis = xa[["p3"]], yaxis = ax[["p3"]],
                 name = tr(lang, "tdot", t = tlab(lang, tbase)), showlegend = FALSE, legendgroup = paste0("t", tbase),
                 marker = list(color = tcol, size = 11, line = list(color = "white", width = 1.5)), hovertemplate = hv(FALSE))

  # Layout
  ptitle <- c(p1 = tr(lang, "p1", study = STUDY[[lang]]),
              p2 = tr(lang, "p2", sz = slab(lang, s$sz)),
              p3 = tr(lang, "p3"))
  lay <- list(font = FONT, separators = if (lang == "fr") ", " else ".'",
              hovermode = "x unified", plot_bgcolor = "white", paper_bgcolor = "white",
              margin = list(l = 64, r = 24, t = 34, b = 40),
              legend = list(orientation = "h", x = 0, xanchor = "left", y = -0.06, yanchor = "top", font = list(size = 12)),
              shapes = list(list(type = "line", xref = "x", yref = "paper", x0 = yr, x1 = yr, y0 = 0, y1 = 1.02,
                                 line = list(color = "#222", width = 1.6)),
                            list(type = "path", xref = xa[["p3"]], yref = ax[["p3"]], path = gp$short, layer = "below",
                                 fillcolor = COL$short, line = list(width = 0)),
                            list(type = "path", xref = xa[["p3"]], yref = ax[["p3"]], path = gp$surplus, layer = "below",
                                 fillcolor = COL$surplus, line = list(width = 0))),
              annotations = list(list(x = yr, xref = "x", y = 1.02, yref = "paper", text = paste0("<b>", yr, "</b>"),
                                      showarrow = FALSE, yanchor = "bottom", font = list(size = 13))))
  for (i in seq_along(panels)) {
    pn <- panels[i]
    xn <- if (i == 1) "xaxis" else paste0("xaxis", i)
    yn <- if (i == 1) "yaxis" else paste0("yaxis", i)
    lay[[xn]] <- list(domain = c(0, 1), anchor = ax[[pn]], range = c(X0 - 0.5, END + 0.5),
                      tickvals = seq(X0, END, 5), ticks = "outside", ticklen = 5, showgrid = FALSE,
                      showline = TRUE, linecolor = "#444", zeroline = FALSE, showticklabels = TRUE,
                      fixedrange = TRUE, showspikes = FALSE)
    if (i > 1) lay[[xn]]$matches <- "x"
    lay[[yn]] <- list(domain = dom[[pn]], anchor = xa[[pn]], range = rng, title = list(text = "<b>TWh</b>", standoff = 6),
                      dtick = 1, gridcolor = "#E5E5E5", zeroline = FALSE, showline = TRUE, linecolor = "#444",
                      ticks = "outside", fixedrange = TRUE)
    lay$annotations[[length(lay$annotations) + 1]] <-
      list(text = paste0("<b>", sub("^[0-9]", i, ptitle[[pn]]), "</b>"), x = 0, xref = "paper", xanchor = "left",
           y = dom[[pn]][2] + 0.008, yref = "paper", yanchor = "bottom", showarrow = FALSE, font = list(size = 14))
  }
  p <- do.call(layout, c(list(p), lay))
  p <- CONFIG(p)
  b <- plotly_build(p)
  metas <- vapply(b$x$data, function(tr) if (is.null(tr$meta)) "" else as.character(tr$meta)[1], "")
  b$x$data <- b$x$data[vapply(b$x$data, function(tr) !is.null(tr$type), TRUE)]  # drop empty base trace if any
  metas <- vapply(b$x$data, function(tr) if (is.null(tr$meta)) "" else as.character(tr$meta)[1], "")
  list(plot = b, idx = setNames(which(metas != "") - 1L, metas[metas != ""]))
}

# ---- On-target numbers -------------------------------------------------------
on_target <- function(d, yr, tkey, lang) {
  tp <- TARGETS[[tkey]]
  nxt <- tp$Jahr[tp$Jahr > yr]
  row <- d[d$Jahr == yr, ]
  out <- list()
  if (length(nxt)) {
    T <- min(nxt); rT <- d[d$Jahr == T, ]; tv <- tp$Values[tp$Jahr == T]; n <- T - yr
    net <- (tv - row$corr) / n
    addloss <- (rT$loss - row$loss) / n
    scen <- (rT$proj - row$proj) / n
    out$req_title <- tr(lang, "req_title", T = T)
    out$req_val <- paste(fmt(net + addloss, 3, lang), tr(lang, "per_year"))
    out$req_sub <- tr(lang, "req_sub", net = fmt(net, 3, lang), loss = fmt(addloss, 3, lang),
                      scen = paste(fmt(scen, 3, lang), tr(lang, "per_year")))
    out$req_bad <- (net + addloss) > scen
  } else {
    T <- max(tp$Jahr)
    out$req_title <- tr(lang, "req_done", T = T)
    out$req_val <- paste(fsign(row$gap, 2, lang), "TWh")
    out$req_sub <- tr(lang, "req_done_sub", gap = paste(fsign(row$gap, 2, lang), "TWh"))
    out$req_bad <- row$gap < 0
  }
  # slope per segment of the target path
  xs <- c(START, tp$Jahr); ys <- c(IST_2025, tp$Values)
  segs <- lapply(seq_len(length(xs) - 1), function(i)
    list(a = xs[i], b = xs[i + 1], m = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i])))
  cur <- which(vapply(segs, function(s) yr >= s$a && yr < s$b, TRUE))
  out$slope_val <- if (length(cur)) paste(fmt(segs[[cur]]$m, 3, lang), tr(lang, "per_year")) else paste("0", tr(lang, "per_year"))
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
  div(class = "d-flex gap-1 align-items-center ms-auto",
      span(class = "small text-muted me-1", icon("download")),
      lapply(c("png", "pdf", "svg"), function(f)
        tags$button(type = "button", class = "btn btn-sm btn-outline-secondary",
                    onclick = sprintf("exportPlot('%s','%s')", id, f), toupper(f))))
}

ui <- page_sidebar(
  title = textOutput("app_title", inline = TRUE),
  window_title = "Wasserkraft / Force hydraulique",
  fillable = FALSE,
  theme = bs_theme(version = 5, bootswatch = "flatly", base_font = font_collection("system-ui", "sans-serif")),
  tags$head(
    tags$script(src = "jspdf.umd.min.js"),
    tags$script(src = "svg2pdf.umd.min.js"),
    tags$script(src = "export.js"),
    tags$style(HTML("
      .bslib-value-box .value-box-value{font-size:1.45rem}
      .kpi-sub{font-size:.85rem;opacity:.9}
      .notes h6{margin-top:.4rem}
      .accordion-button{font-weight:600}
    "))
  ),
  sidebar = sidebar(
    width = 330,
    radioButtons("lang", "Sprache / Langue", c("Deutsch" = "de", "Français" = "fr"), inline = TRUE),
    selectInput("proj", textOutput("l_proj", inline = TRUE), setNames(PROJ, PROJ_LABELS$de), selected = "Zero_Basis_KKW60"),
    selectInput("sz", textOutput("l_sz", inline = TRUE), setNames(SZ, SZ_LABELS$de)),
    radioButtons("target", textOutput("l_target", inline = TRUE), setNames(names(TARGET_LABELS$de), TARGET_LABELS$de),
                 selected = "Mantelerlass", inline = TRUE),
    checkboxInput("target_p", textOutput("l_target_p", inline = TRUE), FALSE),
    div(class = "small text-muted", textOutput("target_p_note")),
    hr(),
    sliderInput("year", textOutput("l_year", inline = TRUE), min = START, max = END, value = START, step = 1, sep = "",
                animate = animationOptions(interval = 650, loop = FALSE,
                                           playButton = icon("play"), pauseButton = icon("pause"))),
    hr(),
    checkboxInput("mid", textOutput("l_mid", inline = TRUE), TRUE),
    checkboxInput("sz_rel", textOutput("l_sz_rel", inline = TRUE), TRUE),
    checkboxInput("anchor", textOutput("l_anchor", inline = TRUE), FALSE),
    div(class = "small text-muted", textOutput("sz_note"))
  ),
  layout_columns(
    fill = FALSE, col_widths = c(3, 3, 3, 3),
    value_box(textOutput("vb_proj_t"), textOutput("vb_proj"), theme = value_box_theme(bg = COL$proj, fg = "white")),
    value_box(textOutput("vb_loss_t"), textOutput("vb_loss"), theme = value_box_theme(bg = "#6A51A3", fg = "white")),
    value_box(textOutput("vb_corr_t"), textOutput("vb_corr"), theme = value_box_theme(bg = COL$corr, fg = "white")),
    uiOutput("vb_gap")
  ),
  navset_card_underline(
    id = "tabs",
    nav_panel(value = "time", title = textOutput("tab_time", inline = TRUE),
              card_body(class = "p-1", div(class = "d-flex", dl_buttons("p_time")),
                        plotlyOutput("p_time", height = "860px")),
              uiOutput("kpis")),
    nav_panel(value = "bridge", title = textOutput("tab_bridge", inline = TRUE),
              card_body(class = "p-1", div(class = "d-flex", dl_buttons("p_bridge")),
                        plotlyOutput("p_bridge", height = "560px"))),
    nav_panel(value = "matrix", title = textOutput("tab_matrix", inline = TRUE),
              card_body(class = "p-1", div(class = "d-flex", dl_buttons("p_matrix")),
                        plotlyOutput("p_matrix", height = "600px")))
  ),
  uiOutput("notes")
)

# ---- Server ----------------------------------------------------------------
server <- function(input, output, session) {

  observe({   # ?lang=fr in the URL
    q <- parseQueryString(session$clientData$url_search)
    if (!is.null(q$lang) && q$lang %in% c("de", "fr")) updateRadioButtons(session, "lang", selected = q$lang)
  })

  L <- reactive(input$lang %||% "de")
  tkey <- reactive(paste0(input$target, if (isTRUE(input$target_p)) "_p" else ""))
  dat <- reactive(compute(input$proj, input$sz, tkey(), input$sz_rel, input$anchor))
  now <- reactive({ d <- dat(); d[d$Jahr == input$year, ] })

  # ---- language switch: relabel inputs, keep selections
  observeEvent(input$lang, {
    l <- L()
    updateSelectInput(session, "proj", choices = setNames(PROJ, PROJ_LABELS[[l]]), selected = input$proj)
    updateSelectInput(session, "sz", choices = setNames(SZ, SZ_LABELS[[l]]), selected = input$sz)
    updateRadioButtons(session, "target", choices = setNames(names(TARGET_LABELS[[l]]), TARGET_LABELS[[l]]),
                       selected = input$target, inline = TRUE)
  }, ignoreInit = TRUE)
  for (k in c("proj", "sz", "target", "target_p", "year", "mid", "sz_rel", "anchor")) local({
    key <- k; output[[paste0("l_", key)]] <- renderText(tr(L(), key))
  })
  outputOptions_all <- function() for (k in c("proj", "sz", "target", "target_p", "year", "mid", "sz_rel", "anchor"))
    outputOptions(output, paste0("l_", k), suspendWhenHidden = FALSE)
  outputOptions_all()

  output$app_title <- renderText(tr(L(), "title"))
  output$target_p_note <- renderText(tr(L(), "target_p_note"))
  output$sz_note <- renderText(tr(L(), "sz_note"))
  output$tab_time <- renderText(tr(L(), "tab_time"))
  output$tab_bridge <- renderText(tr(L(), "tab_bridge"))
  output$tab_matrix <- renderText(tr(L(), "tab_matrix"))

  # ---- value boxes
  output$vb_proj_t <- renderText(tr(L(), "vb_proj"))
  output$vb_loss_t <- renderText(tr(L(), "vb_loss"))
  output$vb_corr_t <- renderText(tr(L(), "vb_corr"))
  output$vb_proj <- renderText(paste(fmt(now()$proj, 2, L()), "TWh"))
  output$vb_loss <- renderText(paste(fsign(-now()$loss, 2, L()), "TWh"))
  output$vb_corr <- renderText(paste0(fmt(now()$corr, 2, L()), " / ", fmt(now()$target, 2, L()), " TWh"))
  output$vb_gap <- renderUI({
    g <- now()$gap; l <- L()
    value_box(tr(l, if (g < 0) "vb_short" else "vb_surplus"), paste(fsign(g, 2, l), "TWh"),
              theme = value_box_theme(bg = if (g < 0) COL$short_s else COL$surplus_s, fg = "white"))
  })

  # ---- on-target numbers below the chart
  kp <- reactive(on_target(dat(), input$year, tkey(), L()))
  output$kpis <- renderUI({
    k <- kp()
    layout_columns(
      fill = FALSE, col_widths = c(6, 6), class = "mt-2",
      value_box(k$req_title, k$req_val, div(class = "kpi-sub", HTML(k$req_sub)),
                theme = value_box_theme(bg = if (k$req_bad) "#7F1D1D" else "#14532D", fg = "white")),
      value_box(tr(L(), "slope_title"), k$slope_val, div(class = "kpi-sub", HTML(k$slope_sub)),
                theme = value_box_theme(bg = "#374151", fg = "white"))
    )
  })

  # ---- time chart: full render on settings change, cheap update on year change
  settings <- reactive(list(lang = L(), proj = input$proj, sz = input$sz, target = input$target,
                            tkey = tkey(), mid = isTRUE(input$mid)))
  idx <- reactiveVal(NULL)
  output$p_time <- renderPlotly({
    s <- settings(); d <- dat()
    r <- build_time(d, isolate(input$year), s)
    idx(r$idx)
    r$plot
  })
  observeEvent(input$year, {
    ix <- idx(); req(ix)
    s <- isolate(settings())
    ff <- fine(isolate(dat()))
    dyn <- dyn_arrays(isolate(dat()), ff, input$year, s$lang)
    gp <- gap_paths(ff, input$year)
    keys <- intersect(names(ix), names(dyn))
    upd <- list(x = lapply(keys, function(k) I(dyn[[k]]$x)),
                y = lapply(keys, function(k) I(dyn[[k]]$y)),
                text = lapply(keys, function(k) I(dyn[[k]]$text)))
    lay <- list("shapes[0].x0" = input$year, "shapes[0].x1" = input$year,
                "annotations[0].x" = input$year, "annotations[0].text" = paste0("<b>", input$year, "</b>"),
                "shapes[1].path" = gp$short, "shapes[2].path" = gp$surplus)
    plotlyProxy("p_time", session) |> plotlyProxyInvoke("update", upd, lay, as.list(unname(ix[keys])))
  }, ignoreInit = TRUE)

  # ---- bridge
  output$p_bridge <- renderPlotly({
    n <- now(); d <- dat(); l <- L(); yr <- input$year
    start <- d$proj[1]; g <- n$proj - start; loss <- -n$loss
    labs <- c(tr(l, if (isTRUE(input$anchor)) "b_start_a" else "b_start"), tr(l, "b_growth"), tr(l, "b_loss"),
              tr(l, "b_corr", yr = yr), tr(l, "b_target", yr = yr))
    lo <- floor(min(start, n$corr, n$target, start + g) - 1.5)
    top <- c(start, start + g, start + g + loss, n$corr, n$target)
    bot <- c(lo, start, start + g, lo, lo)
    base <- pmin(top, bot); hgt <- abs(top - bot)
    val <- c(fmt(start, 2, l), fsign(g, 2, l), fsign(loss, 2, l), fmt(n$corr, 2, l), fmt(n$target, 2, l))
    cols <- c("#9CA3AF", COL$proj, "#6A51A3", COL$corr, TCOL[[input$target]])
    gc <- if (n$gap < 0) COL$short_s else COL$surplus_s
    p <- plot_ly(x = 1:5, y = hgt, base = base, type = "bar", marker = list(color = cols), width = 0.7,
                 text = paste(val, "TWh"), hovertemplate = paste0("%{customdata}: %{text}<extra></extra>"),
                 customdata = labs, textposition = "none", showlegend = FALSE)
    ann <- lapply(1:5, function(i) list(x = i, y = max(top[i], bot[i]), text = paste0("<b>", val[i], "</b>"),
                                         showarrow = FALSE, yanchor = "bottom", yshift = 2))
    ann[[6]] <- list(x = 4.5, y = n$target, ax = 4.5, ay = n$corr, xref = "x", yref = "y", axref = "x", ayref = "y",
                     text = "", showarrow = TRUE, arrowhead = 2, arrowside = "end+start", arrowcolor = gc, arrowwidth = 2)
    ann[[7]] <- list(x = 4.5, y = (n$corr + n$target) / 2, text = paste0("<b>", fsign(n$gap, 2, l), " TWh</b>"),
                     showarrow = FALSE, bgcolor = "white", bordercolor = gc, font = list(color = gc, size = 14))
    shp <- lapply(1:3, function(i) list(type = "line", x0 = i + 0.35, x1 = i + 0.65, y0 = top[i], y1 = top[i],
                                        line = list(color = "#888", width = 1)))
    shp[[4]] <- list(type = "line", x0 = 4.35, x1 = 4.65, y0 = n$corr, y1 = n$corr, line = list(color = "#888", width = 1))
    layout(p, font = FONT, separators = if (l == "fr") ", " else ".'",
           title = list(text = paste0("<b>", tr(l, "b_title", yr = yr, proj = plab(l, input$proj),
                                                 sz = substr(slab(l, input$sz), 1, 3), t = tlab(l, input$target)), "</b>"),
                        x = 0.01, xanchor = "left", font = list(size = 15)),
           xaxis = list(tickvals = 1:5, ticktext = labs, fixedrange = TRUE, showgrid = FALSE),
           yaxis = list(title = list(text = "<b>TWh</b>"), range = c(lo, max(top) + 0.7), fixedrange = TRUE,
                        gridcolor = "#E5E5E5", zeroline = FALSE),
           annotations = ann, shapes = shp, margin = list(t = 60, l = 64, r = 20, b = 50),
           plot_bgcolor = "white", paper_bgcolor = "white") |> CONFIG()
  })

  # ---- matrix
  output$p_matrix <- renderPlotly({
    yr <- input$year; l <- L()
    z <- sapply(SZ, function(sz) sapply(PROJ, function(pr)
      { d <- compute(pr, sz, tkey(), input$sz_rel, input$anchor); d$gap[d$Jahr == yr] }))
    z <- z[rev(seq_len(nrow(z))), , drop = FALSE]                    # first scenario on top
    ylab <- plab(l, rownames(z)); xlab <- paste0("Sz", 1:4)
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
      layout(font = FONT, separators = if (l == "fr") ", " else ".'",
             title = list(text = paste0("<b>", tr(l, "m_title", t = tlab(l, input$target), yr = yr), "</b>"),
                          x = 0.01, xanchor = "left", font = list(size = 15)),
             xaxis = list(fixedrange = TRUE, side = "top"), yaxis = list(fixedrange = TRUE),
             annotations = ann, margin = list(t = 90, l = 140, r = 20, b = 20),
             shapes = list(list(type = "rect", xref = "x", yref = "y", x0 = sj - 0.5, x1 = sj + 0.5,
                                y0 = si - 0.5, y1 = si + 0.5, line = list(color = "black", width = 3))),
             plot_bgcolor = "white", paper_bgcolor = "white") |> CONFIG()
  })

  # ---- export metadata (title + footer for PNG / PDF / SVG)
  observe({
    l <- L(); yr <- input$year; k <- kp()
    base <- paste0(plab(l, input$proj), " · ", slab(l, input$sz), " · ", tr(l, "target"), " ", tlab(l, input$target),
                   if (isTRUE(input$target_p)) " (+1.47 TWh)" else "")
    strip <- function(x) gsub("</?b>", "", x)
    foot_time <- paste0("<b>", k$req_title, ": ", k$req_val, "</b>  (", strip(k$req_sub), ")<br>",
                        "<b>", tr(l, "slope_title"), ":</b> ", strip(k$slope_sub), "<br>",
                        "<span style='color:#666'>", tr(l, "src_short"), "</span>")
    src <- paste0("<span style='color:#666'>", tr(l, "src_short"), "</span>")
    fn <- paste0("wasserkraft_", input$proj, "_", substr(input$sz, 1, 3), "_", input$target, "_", yr)
    session$sendCustomMessage("export-meta", list(id = "p_time", title = paste0(tr(l, "title"), " – ", yr, "<br><span style='font-size:13px;font-weight:normal'>", base, "</span>"),
                                                 footer = foot_time, filename = fn, width = 1400, legend_space = 95,
                                                 height = if (isTRUE(input$mid)) 1150 else 900))
    session$sendCustomMessage("export-meta", list(id = "p_bridge", title = "", footer = src,
                                                 filename = paste0(fn, "_bridge"), width = 1200, height = 700))
    session$sendCustomMessage("export-meta", list(id = "p_matrix", title = "", footer = src,
                                                 filename = paste0("wasserkraft_matrix_", input$target, "_", yr),
                                                 width = 1100, height = 750))
  })

  # ---- notes (open by default)
  output$notes <- renderUI({
    l <- L(); nn <- NOTES[[l]]
    card(class = "notes mt-2",
         card_header(tr(l, "notes")),
         do.call(accordion, c(lapply(nn, function(x) accordion_panel(x$title, HTML(x$body))),
                              list(open = TRUE, multiple = TRUE))))
  })
}

shinyApp(ui, server)
