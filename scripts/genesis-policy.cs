#:project ../.local/genesis-src/src/Genesis.Core/Genesis.Core.csproj
#:property NuGetAudit=false
#:property PublishAot=false
using Genesis.Core;
using System.Text.Json;

// Only the decision policy is sampled. Give one traveller synthetic feeding receipts
// and one legal exit. Apply each intent immediately, without running the world engine.
var traces = new SortedDictionary<string, string[]>();
foreach (var capacity in new[] { 2, 4, 8 })
foreach (var first in new[] { 0, 50, 79, 80, 100 })
foreach (var later in new[] { 0, 50, 79, 80, 100 })
foreach (var other in new[] { 0, 50, 79, 80, 100 })
{
    var policy = new CognitionOptions(CognitionMode.Decide, MemoryCapacity: capacity);
    int Flag(int n) => n / 100.0 >= policy.AdequateNutrition ? 1 : 0;
    var key = $"{capacity}-{Flag(first)}{Flag(later)}{Flag(other)}";
    MindState? mind = null;
    int region = 0;
    var trace = new string[8];
    for (int tick = 1; tick <= trace.Length; tick++)
    {
        var receipt = region == 1 ? other : tick == 1 ? first : later;
        var input = new DecisionObservation(tick, "post-demography", new(1),
            new(new(region), new(0), 1, 0), 25, 1000, 0, region == 0 ? 20 : 1,
            [new(new(1 - region), 1)], new(tick, new(region), receipt / 100.0));
        var step = MindPolicy.Advance(input, mind, policy);
        mind = step.Mind;
        var target = step.Intent!.Destination?.Value ?? region;
        trace[tick - 1] = step.Reason switch
        {
            "adequate-current-feeding" => "fed",
            "insufficient-consecutive-local-evidence" => "wait",
            "explore-unfamiliar-exit" => "cross",
            "no-promising-or-unfamiliar-exit" => "avoid",
            _ => throw new Exception(step.Reason)
        };
        if (target != (trace[tick - 1] == "cross" ? 1 - region : region))
            throw new Exception("Unexpected destination");
        region = target;
    }
    if (traces.TryGetValue(key, out var prior) && !trace.SequenceEqual(prior))
        throw new Exception($"Threshold grouping failed for {key}");
    traces[key] = trace;
}
if (traces.Count != 24) throw new Exception("Incomplete policy samples");
var rows = traces.Select(t => $"  \"{t.Key}\": " + JsonSerializer.Serialize(t.Value));
var json = "{\n" + string.Join(",\n", rows) + "\n}\n";
if (args.Length == 0) Console.Write(json);
else File.WriteAllText(args.Single(), json);
