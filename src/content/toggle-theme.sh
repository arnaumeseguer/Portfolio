#!/bin/sh
# Switches between the light and the dark theme.
# Well done finding it: this one isn't in the explorer.

theme=$(cat ~/.theme)

if [ "$theme" = "light" ]; then
  echo "dark" > ~/.theme
else
  echo "light" > ~/.theme
fi
