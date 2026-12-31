GAME := Infinite-Basketball-10.0-RC.html

.PHONY: build
build:
	cp $(GAME) index.html
	cmp $(GAME) index.html
