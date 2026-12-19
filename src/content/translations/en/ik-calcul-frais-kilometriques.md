---
title: "IK: I built a free app to calculate mileage allowances"
date: "2026-12-19"
lang: "en"
description: "Why I built IK, a free, ad-free web app to log your trips and calculate French mileage allowances with the official tax scale, and how that scale works."
categories: ["Publications"]
tags: ["Blazor"]
---

Every year, when it's time to file the French income tax return, the same question comes up: do I declare my actual expenses ("frais réels") or do I keep the standard 10% deduction? And every year, answering it means digging out your trips, adding them up, finding the right scale… and ending up in a spreadsheet patched together by hand.

To be honest, I didn't want that spreadsheet anymore. So with AppForce, we built **IK**, a small web application to log your trips and calculate your mileage allowances ("indemnités kilométriques"). It is free, ad-free, and online at [ik.appforce.fr](https://ik.appforce.fr/).

## What the tool does

The starting idea is simple: replace the spreadsheet with something just as quick to fill in, but that does the maths for you.

You work with one sheet per month and per vehicle. You enter your trips, and for each one you only need the start and end points: the distance between the two addresses is calculated automatically (through OpenRouteService, with caching so the same round trip isn't computed ten times).

Since most trips come back month after month (the office, a regular client, the depot…), you can save them as templates and pre-fill the next month with your recurring trips. Then you adjust whatever changed, and that's it.

Once a month is over, you can lock the sheet so it isn't modified by mistake, then export it to PDF. That PDF is what you keep aside in case the tax office asks for supporting documents.

On the technical side, for those interested: it is a Blazor application, and the data is hosted in France.

## How the mileage scale works

This is the part I found the least intuitive at first, so I might as well explain it.

The French tax mileage scale ("barème kilométrique") does not give a simple price per kilometre. It depends on two things: the vehicle's fiscal horsepower (CV) and the total distance driven for work during the year. For each horsepower rating there are three distance bands, and each band has its own formula:

**amount = d × coefficient + fixed part**

where *d* is the yearly distance in kilometres. For a car, the bands are: up to 5,000 km, from 5,001 to 20,000 km, and above 20,000 km. Only the middle band has a fixed part; the other two are a plain coefficient.

Take a 5 CV car that drove 12,000 km for work during the year. It falls in the middle band, whose formula is d × 0.357 + 1,395. That gives 12,000 × 0.357 + 1,395 = €5,679.

Two details that matter:

- the scale used for the 2026 return (2025 income) is the same as the one set by the order of 27 March 2023; it hasn't changed since;
- for a 100% electric vehicle, the resulting amount is increased by 20%. In the example above, that would bring it to €6,814.80.

Motorbikes and scooters have their own scale, with different bands and coefficients.

All the details (the five horsepower ratings, the three bands, the coefficients) are on the [2026 mileage scale page](https://ik.appforce.fr/bareme-kilometrique-2026), and there is a dedicated page for the [motorbike and scooter mileage scale](https://ik.appforce.fr/bareme-kilometrique-moto). If you drive electric, the page on [mileage allowances for an electric car](https://ik.appforce.fr/indemnites-kilometriques-voiture-electrique) walks through the calculation with the increase. These pages are in French.

The application applies the scale automatically: you enter your trips, and it picks the right band and formula for the vehicle.

## Actual expenses or the 10% deduction?

That is more or less the question that got me started. By default, the tax office applies a flat 10% deduction on salaries. If your actual work expenses (mileage included) exceed that amount, declaring actual expenses can be worth it. Otherwise, the deduction is enough and there's nothing to justify.

There is no universal answer: it depends on your salary, the distance driven and the vehicle. I tried to sum up what to look at in a page about choosing between [actual expenses and the 10% deduction](https://ik.appforce.fr/frais-reels-ou-abattement-10).

## Try it without an account

If you just want a rough idea of the amount, the home page has a free simulator that doesn't need an account: a few details about the vehicle and the distance, and you get an estimate straight away.

If the result convinces you to switch to actual expenses, you can then create an account to track your trips month by month and get your PDFs at the end of the year.

The application is still young, so I expect there's still room for improvement. If you try it and something is missing (or doesn't work as expected), feel free to tell me, I'm genuinely interested.

The link, once more: [ik.appforce.fr](https://ik.appforce.fr/).
