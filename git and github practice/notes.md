# Initializing git and commiting changes
We initialize git by writing 
```
git init
```
Then we add our changes to git by writing
```
git add <file-name> or ./ 
```
And then to really save this changes to our snapshot commit, we write
```
git commit -m "a commit message"
```
We can check status of our current files by writing:
```
git status
```

# Restoring previous version with git

We can temporarily go back to a specific commit time by writing:
``` 
git checkout <commit-hash>
```
To get commit hash we can write:
```
git log
```
Notice, all the merging, branch making will by default happen to the current checkouted branch or commit. So be careful. 
