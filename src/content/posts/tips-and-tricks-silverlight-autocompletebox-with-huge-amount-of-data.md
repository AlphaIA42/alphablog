---
title: "Tips and tricks : Silverlight autocompletebox with huge amount of data"
date: "2011-12-11"
lang: "en"
description: "This new post will explain the ability to use the autocomplete box with more than 10 000 items in the list. It will result an unpleasant latency… It will freeze your user interface during seconds ! Th"
categories: ["Windows Phone 7"]
tags: ["LinkedIn","Silverlight","Tutoriaux","Visual Studio","WPF"]
---

This new post will explain the ability to use the autocomplete box with more than 10 000 items in the list. It will result an unpleasant latency… It will freeze your user interface during seconds !

# The silverlight solution

You just need to add the System.Windows.Control reference.  
[![](/wp-content/uploads/2011/12/1.png "1")](/wp-content/uploads/2011/12/1.png)  
The main page Xaml is like described below :  
[![](/wp-content/uploads/2011/12/2.png "2")](/wp-content/uploads/2011/12/2.png)

# Generate items

Here is the little code that generate 12 000 lines and put it to the itemsource :  
[![](/wp-content/uploads/2011/12/3.png "3")](/wp-content/uploads/2011/12/3.png)  
You can run the sample at this time. There is a 10 sec latency (dependant to your computer power)…  
[![](/wp-content/uploads/2011/12/4.png "4")](/wp-content/uploads/2011/12/4.png)

# Solve the problem

We will use blend to speed up development and show the simplest way to produce this solution.  
At this time you need to edit the general template (Edit a copy, not create a blank one) :  
[![](/wp-content/uploads/2011/12/5.png "5")](/wp-content/uploads/2011/12/5.png)  
   
And edit the « ItemPanel » of your selector :  
[![](/wp-content/uploads/2011/12/6.png "6")](/wp-content/uploads/2011/12/6.png)  
   
You must replace the « StackPanel » with a VirtualizingStackPanel:  
[![](/wp-content/uploads/2011/12/7-1.png "7-1")](/wp-content/uploads/2011/12/7-1.png) **–>** [![](/wp-content/uploads/2011/12/7-2.png "7-2")](/wp-content/uploads/2011/12/7-2.png)  
At this point you mzy think you have finished but, if you run your solution, you will see it remains the latency.

# Final tips

The tricky trick is to add a MaxHeight that force the system to generate a maximum of 250px of ItemTemplate  
[![](/wp-content/uploads/2011/12/8.png "8")](/wp-content/uploads/2011/12/8.png)  
 

# Sources

Sources are available [here](http://www.alphablog.org/TiercePartie/DemoFiles/AutocompleteVirtualized.zip)
