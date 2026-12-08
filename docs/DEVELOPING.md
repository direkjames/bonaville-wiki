# Editing and publishing

## Edit
All text is in `data.js`. Open `index.html` in a browser to preview; there is no build step.

## Check

```powershell
node tools/check.js "E:\ATLauncher\instances\Bonaville\mods"
```

The folder argument is optional. With it, the check also confirms each listed mod's jar is in the pack. Server-only mods live in another folder, so pass that one too (`E:\bona\server`).

## Publish
1. Push this folder to a public GitHub repository.
2. In the repository, open Settings, then Pages, and deploy from the `main` branch, root folder.
3. At the domain provider, add a `CNAME` record: name `wiki`, value `<github-username>.github.io`.
4. Back in Pages settings, turn on Enforce HTTPS once it is offered.
