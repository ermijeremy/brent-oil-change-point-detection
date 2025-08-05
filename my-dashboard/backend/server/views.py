import os
import pandas as pd
from django.shortcuts import render
from django.http import JsonResponse

address = "C:/Users/hp/Desktop/Kifya/Week_10/Data/"

def brent_prices(request):
    try:
        df = pd.read_csv(address + "BrentOilPrices.csv")
        return JsonResponse(df.to_dict(orient="records"), safe=False)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

def events_data(request):
    try:
        df = pd.read_csv(address + 'events.csv')
        return JsonResponse(df.to_dict(orient="records"), safe=False)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

def correlation_data(request):
    correlations = [
        {
            "change_point_date": "2008-09-15",
            "related_events": [
                {
                    "event": "Global Financial Crisis",
                    "date": "July-September 2008",
                    "impact": "Oil price peaked at $147 in July, then crashed due to collapsing demand",
                    "time_relation": "Immediate aftermath"
                },
                {
                    "event": "Lehman Brothers Collapse",
                    "date": "September 2008",
                    "impact": "Financial market collapse led to demand destruction",
                    "time_relation": "Same week"
                }
            ],
            "price_movement": "High to Low (-75% in 4 months)",
            "confidence": "High"
        },
        {
            "change_point_date": "2009-04-03",
            "related_events": [
                {
                    "event": "Global Financial Intervention",
                    "date": "Q1 2009",
                    "impact": "Stimulus packages began restoring market confidence",
                    "time_relation": "3 months after crisis peak"
                }
            ],
            "price_movement": "Low to Recovery (+200% in 12 months)",
            "confidence": "High"
        },
        {
            "change_point_date": "2020-03-06",
            "related_events": [
                {
                    "event": "COVID-19 Pandemic",
                    "date": "March 2020",
                    "impact": "Global lockdowns caused unprecedented demand destruction",
                    "time_relation": "Simultaneous"
                },
                {
                    "event": "Saudi-Russia Oil Price War",
                    "date": "March 2020",
                    "impact": "Failure of OPEC+ deal led to oversupply",
                    "time_relation": "Same period"
                }
            ],
            "price_movement": "Sharp Crash (-65% in 1 month)",
            "confidence": "Very High"
        },
        {
            "change_point_date": "2020-05-19",
            "related_events": [
                {
                    "event": "Partial Global Reopening",
                    "date": "May 2020",
                    "impact": "Economic activity began recovering from lockdowns",
                    "time_relation": "2 months after crash"
                }
            ],
            "price_movement": "Gradual Recovery (+300% in 12 months)",
            "confidence": "High"
        },
        {
            "change_point_date": "2021-11-26",
            "related_events": [
                {
                    "event": "Omicron Variant Announcement",
                    "date": "November 2021",
                    "impact": "New COVID variant caused demand uncertainty",
                    "time_relation": "Same day"
                },
                {
                    "event": "Strategic Petroleum Reserve Releases",
                    "date": "November 2021",
                    "impact": "US-led coordinated effort to increase supply",
                    "time_relation": "Same week"
                }
            ],
            "price_movement": "Volatile Drop (-20% in 2 weeks)",
            "confidence": "Medium"
        }
    ]
    return JsonResponse(correlations, safe=False)